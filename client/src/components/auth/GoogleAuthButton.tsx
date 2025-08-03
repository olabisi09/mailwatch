import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const GoogleAuthButton = () => {
  return (
    <GoogleLogin
      onSuccess={(res) => {
        if (!res.credential) {
          console.error("No credential received from Google");
          return;
        }
        const decodedToken = jwtDecode(res.credential) as {
          email: string;
          name: string;
          picture: string;
        };
        // const user = {
        //   email: decodedToken.email,
        //   name: decodedToken.name,
        //   picture: decodedToken.picture
        // };
        console.log("Decoded user:", decodedToken);
      }}
      onError={() => {
        console.error("Google login failed");
      }}
    />
  );
};

// clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}

export default GoogleAuthButton;
