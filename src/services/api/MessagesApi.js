import { MESSAGES_QUERY, SERVICES, URLS } from '../../utils/Dec';
import Http from '../../utils/Http';

const MESSAGES_URL = SERVICES.MESSAGES.URL + SERVICES.MESSAGES.METHODS.GET_MESSAGES;

// GET .../api/Messages/?count=99&topics=...&proiority=-1
// Returns an array: [{ id, topicId, topic, title, messageDate, content: null, ... }]
export function GetMessages() {
    return Http.get(MESSAGES_URL, MESSAGES_QUERY);
}

// GET .../api/Messages/{id}
// Returns one message, the same shape with content (HTML), files and real dates
export function GetMessage(id) {
    return Http.get(MESSAGES_URL, encodeURIComponent(id));
}

// Saves an attached file / image to the user's computer (as in the working messages client)
export function DownloadFile(path, fileName) {
    return Http.getBlob(`${URLS.MNG_DOC}${path}`).then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = fileName || '';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    });
}
