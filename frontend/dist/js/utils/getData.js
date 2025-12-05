export const getData = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok)
            throw new Error(`Network Error. ${response.status} ${response.statusText}`);
        const data = await response.json();
        return data;
    }
    catch (error) {
        throw error;
    }
};
//# sourceMappingURL=getData.js.map