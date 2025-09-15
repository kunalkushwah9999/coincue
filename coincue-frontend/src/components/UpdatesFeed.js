// Yeh component admin ke saare updates dikhata hai.
import React from 'react';

// Is component ko Dashboard se sirf 1 cheez milti hai:
// updates: Admin dwara post kiye gaye saare updates ki list (ek array)
const UpdatesFeed = ({ updates }) => {
    return (
        <div className="updates-feed">
            <h3>CoinCue Financial News</h3>
            
            {/* Check karna ki updates ki list khaali hai ya nahi */}
            {updates.length > 0 ? (
                // Agar updates hain, toh har update ke liye ek card banana
                updates.map(upd => (
                    <div key={upd._id} className="update-card">
                        <h4>{upd.title}</h4>
                        <p>{upd.content}</p>
                        <small>{new Date(upd.createdAt).toLocaleString()}</small>
                    </div>
                ))
            ) : (
                // Agar koi update nahi hai, toh yeh message dikhana
                <p>No news available at the moment.</p>
            )}
        </div>
    );
};

export default UpdatesFeed;
