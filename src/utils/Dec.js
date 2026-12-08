// Addresses (env.config.js), as in the working messages client
const SERVICES = JSON.parse(process.env.SERVICES);
const URLS = JSON.parse(process.env.URLS);
const SVIVA = JSON.parse(process.env.SVIVA).sviva;

// Permission levels, as in the working messages client
const RAMAT_HARSHAHA = {
    NO_PERMISSION: 5 //?
};

// Field of GetUserDetails that holds the user's RAMAT_HARSHAHA.
// TODO: confirm the exact name against a real GetUserDetails response.
const USER_RAMAT_HARSHAHA_FIELD = 'RamatHarshaha';
const RAMAT_MIDUR = {
    KLAL_SHABAS: 6
};
const PERMISSIONS = {
    NO_PERMISSIONS: 0,
    READ_PERMISSIONS: 1,
    EDIT_PERMISSIONS: 2
};

// Query of the messages list (GET SERVICES.MESSAGES). "proiority" is spelled
// as the service expects it; -1 = every priority.
const MESSAGES_QUERY = {
    count: 99,
    topics: [13, 22, 24, 20, 1, 31, 2, 35, 30, 5, 12, 27, 33, 26, 16, 18, 29, 21, 37, 32, 11, 38, 8, 9, 10, 14, 7, 19, 28, 23, 15, 6, 39].join(','),
    proiority: -1,
};

// Read / unread is turned off for now: every message is shown as read.
// // Read / unread is not kept by the service, so it is kept in the browser, per user
// const READ_IDS_STORAGE_KEY = 'portal.messages.readIds';

const MESSAGES_PAGE_URL = '/messages';

// How many messages the home-page card shows
const HOME_PREVIEW_COUNT = 3;

const TOAST_DURATION_MS = 6000;

// The "סוג" dropdown. A message belongs to a type by the text of its topic (from the
// service): the topic contains a word of the label (e.g. topic "הודעות אבל" → "אבל").
const MESSAGE_TYPES = [
    { id: 'bereavement', label: 'אבל' },
    { id: 'procedure', label: 'נהלים' },
    { id: 'hr', label: 'משאבי אנוש' },
    { id: 'vacations', label: 'חופשות ושעות' },
    { id: 'welfare', label: 'רווחה' },
    { id: 'security', label: 'ביטחון' },
    { id: 'training', label: 'הדרכות' },
    { id: 'it', label: 'מחשוב' },
    { id: 'events', label: 'אירועים' },
];

// Type of a message whose topic matches none of the list (shown under "כל הסוגים" only)
const OTHER_TYPE = 'other';

const ALL_TYPES = 'all';

const READ_FILTER = {
    ALL: 'all',
    UNREAD: 'unread',
};

const MORE_TEXT = {
    TITLE: 'הודעות',
    TO_ALL_MESSAGES: 'לכל ההודעות',
    NEW_MESSAGE: 'הודעה חדשה',
    SEARCH_PLACEHOLDER: 'חיפוש בהודעות',
    FILTER_ALL: 'הכול',
    FILTER_UNREAD: 'לא נקראו',
    TYPE_LABEL: 'סוג:',
    ALL_TYPES: 'כל הסוגים',
    MARK_ALL_READ: 'סימון הכול כנקרא',
    NO_UNREAD: 'אין הודעות שלא נקראו',
    IMPORTANT: 'חשוב',
    PDF_FILE: 'קובץ PDF',
};

const DAY_GROUPS = {
    TODAY: 'היום',
    THIS_WEEK: 'השבוע',
    EARLIER: 'מוקדם יותר',
};

const WEEK_DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];

const PANE_TEXT = {
    CLOSE: 'סגירת ההודעה',
    EXPAND: 'תצוגה מלאה',
    COLLAPSE: 'יציאה מתצוגה מלאה',
    PRINT: 'הדפסה',
    COPY_LINK: 'העתקת קישור',
    NEXT: 'הודעה הבאה',
    PREVIOUS: 'הודעה קודמת',
    OF: 'מתוך',
    PUBLISHED: 'פורסם:',
    OPEN_IN_NEW_WINDOW: 'פתיחה בחלון חדש',
    DOWNLOAD_FILE: 'הורדת הקובץ',
    DOWNLOAD_IMAGE: 'הורדת התמונה',
    SUMMARY: 'בקצרה',
    PAGE_OF: (page, total) => `עמוד ${page} מתוך ${total}`,
    ZOOM_IN: 'הגדלה',
    ZOOM_OUT: 'הקטנה',
    SELECT_MESSAGE: 'בחרו הודעה מהרשימה כדי לקרוא אותה.',
    LOADING_CONTENT: 'טוען את ההודעה...',
    CONTENT_FAILED: 'לא הצלחנו לטעון את ההודעה.',
    RETRY: 'ניסיון נוסף',
    NO_CONTENT: 'אין תוכן להצגה בהודעה זו.',
};

const ACKNOWLEDGE_TEXT = {
    PENDING_TITLE: 'נוהל שחובה לאשר את קריאתו',
    PENDING_SUBTITLE: deadline => `יש לאשר עד ${deadline} · האישור נשמר בתיק האישי`,
    BUTTON: 'קראתי ואני מאשר/ת',
    CONFIRMED_TITLE: 'אישרת את קריאת הנוהל',
    CONFIRMED_BADGE: '✓ אושר',
};

const FEEDBACK_TEXT = {
    QUESTION: 'ההודעה הייתה ברורה?',
    QUESTION_SUBTITLE: 'המשוב עוזר לנו לכתוב הודעות טובות יותר',
    YES: 'כן',
    NO: 'לא',
    ASK_SENDER: 'שאלה לשולח',
    THANKS_TITLE: 'תודה על המשוב',
    THANKS_SUBTITLE: 'יש לך שאלה על ההודעה? אפשר לפנות ישירות לשולח',
};

const TOAST_TEXT = {
    UNDO: 'ביטול',
    MARKED_READ: count => (count === 1 ? 'הודעה אחת סומנה כנקראה' : `${count} הודעות סומנו כנקראו`),
    LINK_COPIED: 'הקישור הועתק',
    LINK_COPY_FAILED: 'לא הצלחנו להעתיק את הקישור',
};

const EMPTY_STATE = {
    ALL_READ_TITLE: 'קראת את כל ההודעות',
    ALL_READ_TEXT: 'הודעות חדשות יופיעו כאן.',
    SHOW_ALL: 'הצגת כל ההודעות',
    NO_RESULTS_TITLE: 'לא נמצאו הודעות',
    NO_RESULTS_TEXT: 'נסו מילה אחרת או בדקו את האיות.',
    CLEAN_SEARCH: 'ניקוי חיפוש',
    NO_MESSAGES_TITLE: 'אין הודעות להצגה',
    NO_MESSAGES_TEXT: 'הודעות חדשות יופיעו כאן.',
};

const DATA_LOADING_TEXT = {
    LOADING_MESSAGES: 'טוען הודעות...',
    LOADING_FAILD: 'שגיאה בטעינת ההודעות.',
    RETRY: 'ניסיון נוסף',
};

const REMOTE_ENTRY_POINT = `remoteEntry.js?${(Math.random() * 100) + 1}`;

export {
    SVIVA, SERVICES, URLS, RAMAT_HARSHAHA, USER_RAMAT_HARSHAHA_FIELD, RAMAT_MIDUR, PERMISSIONS, MESSAGES_QUERY, /* READ_IDS_STORAGE_KEY, */ REMOTE_ENTRY_POINT,
    MESSAGES_PAGE_URL, HOME_PREVIEW_COUNT, TOAST_DURATION_MS,
    MESSAGE_TYPES, OTHER_TYPE, ALL_TYPES, READ_FILTER, DAY_GROUPS, WEEK_DAYS,
    MORE_TEXT, PANE_TEXT, ACKNOWLEDGE_TEXT, FEEDBACK_TEXT, TOAST_TEXT,
    EMPTY_STATE, DATA_LOADING_TEXT,
}
