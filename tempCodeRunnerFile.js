// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("Mongo_aggregation_pipelines");

db.user.aggregate([
    {
        $group: {
          _id: "$gender",
          totalage: {
            $sum: "$age"
          }
        }
    }
])

