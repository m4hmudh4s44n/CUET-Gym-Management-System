const API_URL = 'http://localhost:5000/api/members';

async function testBackend() {
    try {
        // 1. Create a member
        console.log('Creating member...');
        const createRes = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Debug User',
                email: 'debug@example.com',
                status: 'Active',
                plan: 'Standard',
                phone: '1234567890',
                gender: 'Male'
            })
        });

        if (!createRes.ok) throw new Error(`Create failed: ${createRes.statusText}`);
        const member = await createRes.json();
        console.log('Member created:', member._id);

        if (!member._id) {
            console.error('Error: active member has no ID!');
            return;
        }

        // 2. Delete the member
        console.log('Deleting member:', member._id);
        const deleteRes = await fetch(`${API_URL}/${member._id}`, {
            method: 'DELETE'
        });
        
        if (!deleteRes.ok) throw new Error(`Delete failed: ${deleteRes.statusText}`);
        const deleteData = await deleteRes.json();
        console.log('Delete response:', deleteData);

        // 3. Verify deletion (Expect 404 or success with null/error depending on API)
        // If we try to delete again, it might 404
        const verifyRes = await fetch(`${API_URL}/${member._id}`, { method: 'DELETE' });
        if (verifyRes.status === 404) {
            console.log('Verification: Member passed 404 check request (correctly deleted).');
        } else {
             // Depending on implementation, findByIdAndDelete returns null if not found but doesn't throw,
             // so the controller might return 200 with "Member deleted" or 404 if checked.
             // My controller check was: if (!deletedMember) return 404.
             const verifyData = await verifyRes.json();
             console.log('Verification Status:', verifyRes.status, verifyData);
        }

    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

testBackend();
