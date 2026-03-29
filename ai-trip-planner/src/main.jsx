// Add the import at the top
import Viewtrip from './view-trip/[tripId]/index.jsx';

// Add this to your router array
{
  path: '/view-trip/:tripId'
  element: <Viewtrip />
}



import { GoogleOAuthProvider } from '@react-oauth/google';

// ... inside your ReactDOM.createRoot ...
<GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
  <Header />
  <RouterProvider router={router} />
</GoogleOAuthProvider>