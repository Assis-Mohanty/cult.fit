Center
Feature:
Admin can manage Gym Centers.

Details:
« Create, Update, View, Delete Centers.

+ A center cannot be deleted if active classes are scheduled.

Center Holidays: 

« Admin can declare blackout dates when the center will be closed.

« All class instances on holiday dates must be cancelled automatically.

« Users with bookings on cancelled dates must be notified by email.
Corner Cases:

« Declaring overlapping holidays should merge dates cleanly.

« Trying to delete a center with live bookings should block the operation.



Center
id
centerName
classes
cityId
stateId
operationalHours# cult.fit
