import {
  ALL_TYPES, DAY_GROUPS, MESSAGE_TYPES, MORE_TEXT, OTHER_TYPE, RAMAT_HARSHAHA, READ_FILTER, USER_RAMAT_HARSHAHA_FIELD, WEEK_DAYS,
} from './Dec';

const pad = value => String(value).padStart(2, '0');

const startOfDay = (date) => {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
};

const daysAgo = (isoDate, now = new Date()) => {
  const diff = startOfDay(now) - startOfDay(new Date(isoDate));
  return Math.round(diff / 86400000);
};

const formatDate = isoDate => {
  const date = new Date(isoDate);
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
};

const formatTime = isoDate => {
  const date = new Date(isoDate);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const formatDateTime = isoDate => `${formatDate(isoDate)}, ${formatTime(isoDate)}`;

// Time column in the list: today → 07:40, this week → day name, older → 29.10
const formatListTime = (isoDate, now = new Date()) => {
  const age = daysAgo(isoDate, now);
  const date = new Date(isoDate);
  // The service sends most dates without a time (00:00): show the date instead
  const hasTime = date.getHours() !== 0 || date.getMinutes() !== 0;
  if (age <= 0 && hasTime) return formatTime(isoDate);
  if (age <= 0) return `${date.getDate()}.${date.getMonth() + 1}`;
  if (age < 7) return WEEK_DAYS[date.getDay()];
  return `${date.getDate()}.${date.getMonth() + 1}`;
};

const getDayGroup = (isoDate, now = new Date()) => {
  const age = daysAgo(isoDate, now);
  if (age <= 0) return DAY_GROUPS.TODAY;
  if (age < 7) return DAY_GROUPS.THIS_WEEK;
  return DAY_GROUPS.EARLIER;
};

// [{ label, messages }] in the order the messages arrive (newest first)
const groupByDay = (messages, now = new Date()) => messages.reduce((groups, message) => {
  const label = getDayGroup(message.publishedAt, now);
  const last = groups[groups.length - 1];
  if (last && last.label === label) {
    last.messages.push(message);
  } else {
    groups.push({ label, messages: [message] });
  }
  return groups;
}, []);

const sortNewestFirst = messages => [...messages]
  .sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt));

const isBereavement = message => message.type === 'bereavement';

const isPdf = message => message.content?.kind === 'pdf';

// Second line of a row: "ביטחון · לכל העובדים" / "משאבי אנוש · קובץ PDF"
const getMessageMeta = message => [
  message.department,
  isPdf(message) ? MORE_TEXT.PDF_FILE : message.audience,
].filter(Boolean).join(' · ');

const getMessageTitle = message => message.fullTitle || message.title;

const getPublishedText = (message) => {
  const published = isPdf(message)
    ? formatDateTime(message.publishedAt)
    : formatDate(message.publishedAt);
  return [`פורסם: ${published}`, message.effectiveText].filter(Boolean).join(' · ');
};

const matchesSearch = (message, searchText) => {
  const normalized = searchText.trim().toLocaleLowerCase('he');
  if (!normalized) return true;
  return [message.title, message.fullTitle, message.preview, message.department, message.categoryLabel]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase('he')
    .includes(normalized);
};

// keepIds: messages opened while the "unread" filter is on stay in the list
// until the filter changes, so the list doesn't jump under the reader.
const filterMessages = (messages, { readFilter, type, searchText, keepIds }) => messages.filter(message => (
  (readFilter !== READ_FILTER.UNREAD || !message.isRead || Boolean(keepIds?.has(String(message.id))))
  && (type === ALL_TYPES || message.type === type)
  && matchesSearch(message, searchText)
));

// The service sends "0001-01-01T00:00:00" for a date that is not set
const toDate = value => (value && !String(value).startsWith('0001-') ? value : null);

// Type (MESSAGE_TYPES id) of a message from the service, by the text of its topic
const getMessageType = (item) => {
  const topic = item.topic || '';
  const type = MESSAGE_TYPES.find(option => option.label.split(' ')
    .some(word => word.length > 2 && topic.includes(word)));
  return type ? type.id : OTHER_TYPE;
};

// Attached file and image of a message (from GET Messages/{id}), as in the working
// messages client: path = where it is under URLS.MNG_DOC, name = the name it is saved under.
const getAttachments = (item) => {
  if (!item) return [];
  const attachments = [];
  if (item.fileName || item.newFileName) {
    attachments.push({
      kind: 'file',
      name: item.fileName || item.newFileName,
      path: item.newFileName || item.fileName,
    });
  }
  if (item.image) {
    attachments.push({ kind: 'image', name: item.image, path: item.image });
  }
  return attachments;
};

// A message from the service → the shape the components use
const toMessage = item => ({
  id: String(item.id),
  type: getMessageType(item),
  topicId: item.topicId,
  categoryLabel: item.topic,
  department: item.topic,
  title: item.title,
  publishedAt: toDate(item.messageDate) || toDate(item.insertDate),
  isRead: true, // read / unread is turned off for now — was: readIds.has(String(item.id))
  isImportant: false,
  content: item.content ? { kind: 'html', html: item.content } : null,
});

// "הודעה חדשה" is shown only to a user with a permission level (RAMAT_HARSHAHA)
// other than NO_PERMISSION. No user, or no level in the user details → hidden.
const canPublishMessages = (user) => {
  const level = user?.[USER_RAMAT_HARSHAHA_FIELD];
  if (level === undefined || level === null || level === '') return false;
  return Number(level) !== RAMAT_HARSHAHA.NO_PERMISSION;
};

export {
  canPublishMessages,
  getAttachments,
  toMessage,
  filterMessages,
  formatDate,
  formatDateTime,
  formatListTime,
  getMessageMeta,
  getMessageTitle,
  getPublishedText,
  groupByDay,
  isBereavement,
  isPdf,
  sortNewestFirst,
};
