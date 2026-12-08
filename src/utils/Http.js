// As in the working messages client
class Http {

    static get = async (url, data, signal) => {
        if (data) {
            typeof (data) !== 'object'
                ? url += data
                : url += `?${Object.keys(data).map(key => `${key}=${data[key]}`).join('&')}`;
        }

        const response = await fetch(url, { credentials: 'include', signal: signal });
        if (!response.ok) throw { message: response.statusText, status: response.status };
        if (response.status === 204) return;
        return response.json();
    }

    static post = async (url, data) => {
        const response = await fetch(url,
            {
                method: 'POST',
                credentials: 'include',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })

        if (!response.ok) throw { message: response.statusText, status: response.status };
        if (response.status === 204) return;
        return response.json()
    }

    static getBlob = (url, data) => {
        if (!!data) {
            if (typeof (data) === "string") {
                url = `${url}?${data}`;
            }
            else {
                url = `${url}?${Object.keys(data).map(key => `${key}=${data[key]}`).join('&')}`;
            }
        }
        return fetch(url, {
            credentials: 'include'
        })
            .then((response) => {
                if (!response.ok) {
                    if (response.status === 413)
                        throw response.status;
                    else
                        throw Error(response.statusText);
                }
                return response.blob();
            })
    }
}

export default Http;
