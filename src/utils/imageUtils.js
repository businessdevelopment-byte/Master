export const getDisplayableImageUrl = (url) => {
    if (!url) return null;
    if (typeof url !== 'string') return url;

    const trimmedUrl = url.trim();

    try {
        if (/^[a-zA-Z0-9_-]{28,35}$/.test(trimmedUrl)) {
            return `https://drive.google.com/thumbnail?id=${trimmedUrl}&sz=w150`;
        }

        let driveId = null;
        const ucExportMatch = trimmedUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        const directMatch = trimmedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        const openMatch = trimmedUrl.match(/open\?id=([a-zA-Z0-9_-]+)/);

        if (directMatch) driveId = directMatch[1];
        else if (openMatch) driveId = openMatch[1];
        else if (ucExportMatch && (trimmedUrl.includes("drive.google.com") || trimmedUrl.includes("docs.google.com"))) {
            driveId = ucExportMatch[1];
        }

        if (driveId) {
            return `https://drive.google.com/thumbnail?id=${driveId}&sz=w150`;
        }

        if (trimmedUrl.includes("drive.google.com") || trimmedUrl.includes("docs.google.com")) {
            const anyIdMatch = trimmedUrl.match(/([a-zA-Z0-9_-]{25,})/);
            if (anyIdMatch && anyIdMatch[1]) {
                return `https://drive.google.com/thumbnail?id=${anyIdMatch[1]}&sz=w150`;
            }
        }

        return trimmedUrl;
    } catch (e) {
        console.error("Error processing image URL:", url, e);
        return trimmedUrl;
    }
};
