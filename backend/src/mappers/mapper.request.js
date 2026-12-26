export function mapRequestDetails(request) {
    const quotes = request.quotes.map(({ id, providerName, amount, message, createdAt }) => ({
        id, providerName, amount, message, createdAt,
    }));
    return { ...mapRequest(request), quoteCount: quotes.length, quotes };
}

export function mapListedRequest(request) {
    return { ...mapRequest(request), quoteCount: Number(request.quoteCount) };
}

export function mapRequest(request) {
    const { id, title, category, budget, currency, city, createdAt, updatedAt } = request;
    return { id, title, category, budget, currency, city, createdAt, updatedAt };
}
