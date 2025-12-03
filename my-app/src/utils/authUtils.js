export const getUserIdFromToken = () => {
  const token = localStorage.getItem("authToken");
  if (!token) return null;

  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const payload = JSON.parse(jsonPayload);
    
    console.log("Decoded Token Payload:", payload);
    const nameIdentifier = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier";

    const userId = payload[nameIdentifier] || 
                   payload.nameid || 
                   payload.sub || 
                   payload.Id || 
                   payload.id ||
                   payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/primarysid"];

    return userId;
  } catch (e) {
    console.error("Failed to decode token", e);
    return null;
  }
};