export const experiments = [
 {slug:'inventory',projects:['rentsnap'],relation:'RentSnap uses availability rules to prevent overlapping bookings from exceeding stock.',kind:'inventory',category:'Business logic',title:'Inventory guard',description:'Explore how overlapping reservations affect available stock.',lesson:'A production system must validate on the server and protect concurrent writes with a database transaction.'},
 {slug:'request',projects:['eventhive','rentsnap'],relation:'Both projects explore API validation and authenticated requests.',kind:'request',category:'REST APIs',title:'Request lifecycle',description:'Follow validation, authentication and response status.',lesson:'Validate untrusted input, enforce permissions and return predictable status codes.'},
 {slug:'relations',projects:['eventhive','rentsnap'],relation:'Both projects model relationships between records using relational databases.',kind:'relations',category:'SQL',title:'Relational data',description:'Filter bookings by customer and see a simple join.',lesson:'Foreign keys connect records without duplicating customer data.'},
] as const;
export type ExperimentKind=typeof experiments[number]['kind'];
