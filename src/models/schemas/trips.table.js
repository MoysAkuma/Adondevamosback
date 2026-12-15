/**
 * Trips Table Schema
 * Defines the structure of the 'trips' table in the database
 */

export const TripsTable = {
  tableName: 'trips',
  schema: 'trips',
  
  columns: {
    id: {
      type: 'integer',
      primaryKey: true,
      autoIncrement: true,
      nullable: false
    },
    name: {
      type: 'varchar',
      nullable: false
    },
    description: {
      type: 'text',
      nullable: true
    },
    initialdate: {
      type: 'date',
      nullable: false
    },
    finaldate: {
      type: 'date',
      nullable: false
    },
    isinternational: {
      type: 'boolean',
      default: false,
      nullable: false
    },
    ownerid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'users',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    createddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    },
    updateddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    }
  },

  indexes: [
    { columns: ['ownerid'] },
    { columns: ['initialdate'] },
    { columns: ['finaldate'] },
    { columns: ['createddate'] }
  ]
};

/**
 * Trips Itinerary Table Schema
 * Defines the structure of the 'trips_itinerary' table
 */
export const TripsItineraryTable = {
  tableName: 'trips_itinerary',
  schema: 'trips',
  
  columns: {
    id: {
      type: 'integer',
      primaryKey: true,
      autoIncrement: true,
      nullable: false
    },
    tripid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'trips',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    placeid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'places',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    initialdate: {
      type: 'date',
      nullable: false
    },
    finaldate: {
      type: 'date',
      nullable: false
    },
    createddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    },
    orden: {
      type: 'integer',
      default: 0,
      nullable: false
    }
  },

  indexes: [
    { columns: ['tripid'] },
    { columns: ['placeid'] },
    { columns: ['tripid', 'placeid'] }
  ]
};

/**
 * Trips Members Table Schema
 * Defines the structure of the 'trips_members' table
 */
export const TripsMembersTable = {
  tableName: 'trips_members',
  schema: 'trips',
  
  columns: {
    id: {
      type: 'integer',
      primaryKey: true,
      autoIncrement: true,
      nullable: false
    },
    tripid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'trips',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    userid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'users',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    hide: {
      type: 'boolean',
      default: false,
      nullable: false
    },
    createddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    }
  },

  indexes: [
    { columns: ['tripid'] },
    { columns: ['userid'] },
    { columns: ['tripid', 'userid'], unique: true }
  ]
};

/**
 * Trips Gallery Table Schema
 * Defines the structure of the 'trips_gallery' table
 */
export const TripsGalleryTable = {
  tableName: 'trips_gallery',
  schema: 'trips',
  
  columns: {
    id: {
      type: 'integer',
      primaryKey: true,
      autoIncrement: true,
      nullable: false
    },
    tripid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'trips',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    filename: {
      type: 'varchar',
      nullable: false
    },
    completeurl: {
      type: 'text',
      nullable: false
    },
    createddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    },
    iscover: {
      type: 'boolean',
      default: false,
      nullable: false
    },
    placeid: {
      type: 'integer',
      nullable: true,
      foreignKey: {
        table: 'places',
        column: 'id',
        onDelete: 'SET NULL'
      }
    },
    orden: {
      type: 'integer',
      default: 0,
      nullable: false
    },
    descripcion: {
      type: 'text',
      nullable: false
    },
    captureddate : {
      type: 'date',
      default: null,
      nullable: true
    },
  },

  indexes: [
    { columns: ['tripid'] },
    { columns: ['placeid'] },
    { columns: ['tripid', 'orden'] },
    { columns: ['filename'] }
  ]
};
export const TripsCommentsTable = {
  tableName: 'trips_comments',
  schema: 'trips',
  
  columns: {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: 'uuid_generate_v4()',
      nullable: false
    },
    trip_id: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'trips',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    userid: {
      type: 'integer',
      nullable: false,
      foreignKey: {
        table: 'users',
        column: 'id',
        onDelete: 'CASCADE'
      }
    },
    title: {
      type: 'text',
      nullable: false
    },
    body: {
      type: 'text',
      nullable: false
    },
    createddate: {
      type: 'timestamp',
      default: 'now()',
      nullable: false
    },
    answered_to: {
      type: 'uuid',
      nullable: true,
      foreignKey: {
        table: 'trips_comments',
        column: 'id',
        onDelete: 'SET NULL'
      }
    }
  },

  indexes: [
    { columns: ['trip_id'] },
    { columns: ['userid'] }
  ]
};
export default {
  TripsTable,
  TripsItineraryTable,
  TripsMembersTable,
  TripsGalleryTable,
  TripsCommentsTable
};
