const config = require('./config/index');

module.exports = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Uniroom API',
      version: '1.0.0',
      description: 'Uniroom backend API documentation'
    },
    servers: [
      {
        url: config.apiPrefix
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        UserSchema: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            email: { type: 'string' },
            isEmailVerified: { type: 'boolean' },
            displayName: { type: 'string' },
            phoneNumber: { type: 'string' },
            sharePhoneNumber: { type: 'boolean' },
            role: { type: 'string' },
            tier: { type: 'string' },
            totalLiveDays: { type: 'number' },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        },
        ListingSchema: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            owner: { $ref: '#/components/schemas/UserSchema' },
            type: { type: 'string' },
            area: { type: 'number' },
            rentPrice: { type: 'number' },
            isAllInclusive: { type: 'boolean' },
            approximateBillsCost: { type: 'number' },
            hasResidenza: { type: 'boolean' },
            hasPrivateBathroom: { type: 'boolean' },
            neighborhood: { type: 'string' },
            street: { type: 'string' },
            location: {
              type: 'object',
              properties: {
                type: { type: 'string' },
                coordinates: { type: 'array', items: { type: 'number' } }
              }
            },
            totalPeopleInHouse: { type: 'number' },
            peopleInRoom: { type: 'number' },
            availabilityDate: { type: 'string' },
            hasAgencyFee: { type: 'boolean' },
            depositAmount: { type: 'number' },
            description: { type: 'string' },
            contactDetails: { type: 'object' },
            images: { type: 'array', items: { type: 'string' } },
            status: { type: 'string' },
            expiresAt: { type: 'string' },
            liveDaysUsed: { type: 'number' },
            views: { type: 'number' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        },
        SavedListingSchema: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            listing: { $ref: '#/components/schemas/ListingSchema' },
            folder: { type: 'string', nullable: true },
            createdAt: { type: 'string' }
          }
        },
        FolderSchema: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            name: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' }
          }
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            data: { type: 'array', items: { type: 'object' } },
            page: { type: 'number' },
            limit: { type: 'number' },
            total: { type: 'number' }
          }
        }
      }
    }
  },
  apis: ['./components/**/*.router.js']
};
