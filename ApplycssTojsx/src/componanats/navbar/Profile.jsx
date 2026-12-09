
import DataList from './DataList'

const Profile = () => {
    let profileData=["cart","wishlist","Login","Sign Up"]
  return (
    <>
      <DataList data={profileData}/>   
    </>
  );
};

export default Profile;
