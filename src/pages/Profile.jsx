

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Profile</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">User Information</h2>
          <p className="mb-2"><strong>Name:</strong> John Doe</p>
          <p className="mb-2"><strong>Email:</strong> john.doe@example.com</p>
          <p className="mb-2"><strong>Phone:</strong> (123) 456-7890</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;