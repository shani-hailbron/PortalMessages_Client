// Addresses and routes, as in the working messages client (PortalMessagesClient)
const getEnvVariables = (sviva) => {
    return toJson({
        SVIVA: {
            sviva: sviva
        },
        SERVICES: {
            IWAF_USER: {
                URL: `https://${sviva}iwaf./ControllersSrv/api/User/`,
                METHODS: {
                    GET_USER_DETAILS: 'GetUserDetails'
                }
            },
            MESSAGES: {
                URL: `https://${sviva}api-messages/GeneralMessages_API/`,
                METHODS: {
                    GET_MESSAGES: 'api/Messages/',
                }
            },
        },
        URLS: {
            // Attached files and images: MNG_DOC + newFileName / fileName / image
            MNG_DOC: `https://${sviva}mngdoc/sites/`,
            // "הודעה חדשה" opens this page in a new tab
            NEW_MESSAGE: `https://${sviva}mfe-tikshoretdigitalit/NihulVeHafatzatTchanim_Client/addMessage`,
            // Address that the relative paths inside a message's HTML (e.g. ../Notice/images/x.gif)
            // are resolved against. TODO: fill in once the old system's address is known.
            CONTENT_BASE: '',
        }
    })
}

const toJson = (obj) => {
    return Object.entries(obj).reduce((acc, [key, value]) => {
        acc[key] = typeof value === 'object' ? JSON.stringify(value) : value;
        return acc;
    }, {})
}

module.exports = { getEnvVariables }
