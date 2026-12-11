export const GENSAN_EVENTS_URI = {
    tenantName: "GENSAN",
    baseUrl:
        "https://msugensan2.sharepoint.com/sites/msugensan/_api/web/lists/GetByTitle('Events')/items",
    queryParams: {},
};

export const getEventLink = (id) =>
    `https://msugensan2.sharepoint.com/sites/msugensan/Lists/Events/DispForm.aspx?ID=${id}`;

// Description is a rich-text column, so strip tags and show plain text.
export const toPlainText = (html) =>
    (html || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

const normalize = (value) => (value || "").trim().toLowerCase();

// Events whose Location matches the building Title and that have not ended yet.
export const getEventsForBuilding = (events, buildingTitle) => {
    if (!events || !buildingTitle) return [];
    const now = new Date();
    return events
        .filter(
            (event) =>
                normalize(event.Location) === normalize(buildingTitle) &&
                new Date(event.EndDate || event.EventDate) >= now,
        )
        .sort((a, b) => new Date(a.EventDate) - new Date(b.EventDate));
};
