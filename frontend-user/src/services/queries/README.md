# Query layer (future)

Optional integration point for TanStack Query / Vue Query:

- Move list/detail fetching from Pinia actions into `queries/listings.queries.ts`
- Keep mappers and `apiClient` unchanged
- Stores become UI/session state; server cache lives in query client

Example future file: `queries/listings.queries.ts` with `useListingsListQuery(filters)`.
