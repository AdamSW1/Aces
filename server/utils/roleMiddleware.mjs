/**
 * Check if the users role matches OR if their name matches the asked for username
 * @param {*} requiredRoles an array of roles needed to access the endpoint
 * @returns an error if user does not have the required role
 */
export const checkRoleOrSelf = (requiredRoles) => {
  return (req, res, next) => {    
    const userRole = req.session.user.role;
    const username = req.session.user.name;
    
    // Check if this user is accessing their own resource
    const requestedUsername = req.params.username;
    const isSelfAccess = requestedUsername && username === requestedUsername;
    
    // Allow access if user has required role OR is accessing their own data
    if (isSelfAccess || (userRole && requiredRoles.includes(userRole))) {
      return next();
    }
    
    // Otherwise, deny access
    return res.status(403).json({ message: 'Forbidden - Insufficient permissions' });
  };
};