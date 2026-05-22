const ACTIVE_BASE = {
  status: 'active',
  expiresAt: { $gt: new Date() }
};

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const setRange = (target, key, min, max) => {
  if (min == null && max == null) return;
  target[key] = {};
  if (min != null) target[key].$gte = min;
  if (max != null) target[key].$lte = max;
};

/**
 * Build MongoDB match for public listings. All provided filters combine with AND.
 * @param {object} query - validated query
 * @param {string[]} exclude - facet field groups to omit from match
 */
const buildListingMatch = (query, exclude = []) => {
  const match = { ...ACTIVE_BASE };

  if (!exclude.includes('type') && query.type) {
    match.type = query.type;
  }

  if (!exclude.includes('price')) {
    setRange(match, 'rentPrice', query.minPrice, query.maxPrice);
  }

  if (!exclude.includes('area')) {
    setRange(match, 'area', query.minArea, query.maxArea);
  }

  if (!exclude.includes('bills')) {
    setRange(
      match,
      'approximateBillsCost',
      query.minApproximateBillsCost,
      query.maxApproximateBillsCost
    );
  }

  if (!exclude.includes('deposit')) {
    if (query.hasDeposit === true) {
      match.depositAmount = { $gt: 0 };
    } else if (query.hasDeposit === false) {
      match.$and = (match.$and || []).concat([
        {
          $or: [
            { depositAmount: { $exists: false } },
            { depositAmount: null },
            { depositAmount: 0 }
          ]
        }
      ]);
    } else {
      setRange(match, 'depositAmount', query.minDeposit, query.maxDeposit);
    }
  }

  if (!exclude.includes('isAllInclusive') && query.isAllInclusive !== undefined) {
    match.isAllInclusive = query.isAllInclusive;
  }

  if (!exclude.includes('hasResidenza') && query.hasResidenza !== undefined) {
    match.hasResidenza = query.hasResidenza;
  }

  if (!exclude.includes('hasPrivateBathroom') && query.hasPrivateBathroom !== undefined) {
    match.hasPrivateBathroom = query.hasPrivateBathroom;
  }

  if (!exclude.includes('hasAgencyFee') && query.hasAgencyFee !== undefined) {
    match.hasAgencyFee = query.hasAgencyFee;
  }

  if (!exclude.includes('city') && query.city) {
    match.city = new RegExp(`^${escapeRegex(query.city)}$`, 'i');
  }

  if (!exclude.includes('neighborhood') && query.neighborhood) {
    match.neighborhood = new RegExp(`^${escapeRegex(query.neighborhood)}$`, 'i');
  }

  if (!exclude.includes('peopleInRoom')) {
    setRange(match, 'peopleInRoom', query.minPeopleInRoom, query.maxPeopleInRoom);
  }

  if (!exclude.includes('totalPeopleInHouse')) {
    setRange(
      match,
      'totalPeopleInHouse',
      query.minTotalPeopleInHouse,
      query.maxTotalPeopleInHouse
    );
  }

  if (!exclude.includes('availability')) {
    if (query.availableFrom || query.availableTo) {
      match.availabilityDate = {};
      if (query.availableFrom) match.availabilityDate.$gte = query.availableFrom;
      if (query.availableTo) match.availabilityDate.$lte = query.availableTo;
    }
  }

  return match;
};

const formatBucketCounts = (rows, valueKey = '_id') =>
  rows
    .filter((row) => row[valueKey] != null)
    .map((row) => ({
      value: row[valueKey],
      count: row.count
    }));

const computeFacets = async (Listing, query) => {
  const [scoped, global] = await Promise.all([
    Listing.aggregate([
      { $match: buildListingMatch(query) },
      {
        $facet: {
          type: [{ $group: { _id: '$type', count: { $sum: 1 } } }],
          isAllInclusive: [{ $group: { _id: '$isAllInclusive', count: { $sum: 1 } } }],
          hasResidenza: [{ $group: { _id: '$hasResidenza', count: { $sum: 1 } } }],
          hasPrivateBathroom: [
            { $group: { _id: '$hasPrivateBathroom', count: { $sum: 1 } } }
          ],
          hasAgencyFee: [{ $group: { _id: '$hasAgencyFee', count: { $sum: 1 } } }],
          cities: [
            { $match: { city: { $exists: true, $ne: '' } } },
            { $group: { _id: '$city', count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } },
            { $limit: 20 }
          ],
          neighborhoods: [
            { $match: { neighborhood: { $exists: true, $ne: '' } } },
            { $group: { _id: '$neighborhood', count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } },
            { $limit: 30 }
          ],
          rentPrice: [
            {
              $group: {
                _id: null,
                min: { $min: '$rentPrice' },
                max: { $max: '$rentPrice' },
                avg: { $avg: '$rentPrice' }
              }
            }
          ],
          area: [
            {
              $group: {
                _id: null,
                min: { $min: '$area' },
                max: { $max: '$area' },
                avg: { $avg: '$area' }
              }
            }
          ],
          approximateBillsCost: [
            {
              $match: { isAllInclusive: false, approximateBillsCost: { $exists: true } }
            },
            {
              $group: {
                _id: null,
                min: { $min: '$approximateBillsCost' },
                max: { $max: '$approximateBillsCost' }
              }
            }
          ],
          peopleInRoom: [
            { $group: { _id: '$peopleInRoom', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
          ],
          totalPeopleInHouse: [
            { $group: { _id: '$totalPeopleInHouse', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
          ],
          depositAmount: [
            {
              $group: {
                _id: null,
                min: { $min: '$depositAmount' },
                max: { $max: '$depositAmount' }
              }
            }
          ],
          withDeposit: [
            {
              $group: {
                _id: { $cond: [{ $gt: ['$depositAmount', 0] }, true, false] },
                count: { $sum: 1 }
              }
            }
          ]
        }
      }
    ]),
    Listing.aggregate([
      { $match: ACTIVE_BASE },
      {
        $facet: {
          rentPrice: [
            {
              $group: {
                _id: null,
                min: { $min: '$rentPrice' },
                max: { $max: '$rentPrice' }
              }
            }
          ],
          area: [
            {
              $group: {
                _id: null,
                min: { $min: '$area' },
                max: { $max: '$area' }
              }
            }
          ],
          approximateBillsCost: [
            {
              $match: { isAllInclusive: false, approximateBillsCost: { $exists: true } }
            },
            {
              $group: {
                _id: null,
                min: { $min: '$approximateBillsCost' },
                max: { $max: '$approximateBillsCost' }
              }
            }
          ],
          depositAmount: [
            {
              $group: {
                _id: null,
                min: { $min: '$depositAmount' },
                max: { $max: '$depositAmount' }
              }
            }
          ]
        }
      }
    ])
  ]);

  const scopedRow = scoped[0] || {};
  const globalRow = global[0] || {};
  const rentScoped = scopedRow.rentPrice?.[0];
  const rentGlobal = globalRow.rentPrice?.[0];
  const areaScoped = scopedRow.area?.[0];
  const areaGlobal = globalRow.area?.[0];
  const billsScoped = scopedRow.approximateBillsCost?.[0];
  const billsGlobal = globalRow.approximateBillsCost?.[0];
  const depositScoped = scopedRow.depositAmount?.[0];
  const depositGlobal = globalRow.depositAmount?.[0];

  return {
    scoped: {
      total: scopedRow.type?.reduce((sum, row) => sum + row.count, 0) ?? 0,
      types: formatBucketCounts(scopedRow.type || []),
      isAllInclusive: formatBucketCounts(scopedRow.isAllInclusive || []),
      hasResidenza: formatBucketCounts(scopedRow.hasResidenza || []),
      hasPrivateBathroom: formatBucketCounts(scopedRow.hasPrivateBathroom || []),
      hasAgencyFee: formatBucketCounts(scopedRow.hasAgencyFee || []),
      withDeposit: formatBucketCounts(scopedRow.withDeposit || []),
      cities: formatBucketCounts(scopedRow.cities || []),
      neighborhoods: formatBucketCounts(scopedRow.neighborhoods || []),
      peopleInRoom: formatBucketCounts(scopedRow.peopleInRoom || []),
      totalPeopleInHouse: formatBucketCounts(scopedRow.totalPeopleInHouse || [])
    },
    bounds: {
      rentPrice: {
        min: rentGlobal?.min ?? 0,
        max: rentGlobal?.max ?? 2000,
        filteredMin: rentScoped?.min,
        filteredMax: rentScoped?.max
      },
      area: {
        min: areaGlobal?.min ?? 0,
        max: areaGlobal?.max ?? 200,
        filteredMin: areaScoped?.min,
        filteredMax: areaScoped?.max
      },
      approximateBillsCost: {
        min: billsGlobal?.min ?? 0,
        max: billsGlobal?.max ?? 300,
        filteredMin: billsScoped?.min,
        filteredMax: billsScoped?.max
      },
      depositAmount: {
        min: depositGlobal?.min ?? 0,
        max: depositGlobal?.max ?? 5000,
        filteredMin: depositScoped?.min,
        filteredMax: depositScoped?.max
      }
    }
  };
};

/** Simpler facet payload for API consumers */
const mapFacetsForResponse = (raw) => ({
  types: raw.scoped.types,
  isAllInclusive: raw.scoped.isAllInclusive,
  hasResidenza: raw.scoped.hasResidenza,
  hasPrivateBathroom: raw.scoped.hasPrivateBathroom,
  hasAgencyFee: raw.scoped.hasAgencyFee,
  withDeposit: raw.scoped.withDeposit,
  cities: raw.scoped.cities,
  neighborhoods: raw.scoped.neighborhoods,
  peopleInRoom: raw.scoped.peopleInRoom,
  totalPeopleInHouse: raw.scoped.totalPeopleInHouse,
  bounds: raw.bounds
});

module.exports = {
  ACTIVE_BASE,
  buildListingMatch,
  computeFacets,
  mapFacetsForResponse
};
