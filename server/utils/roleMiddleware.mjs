/**
 * Checks if the user has a role in the requiredRoles array
 * @param {*} requiredRoles an array of roles needed to access the endpoint
 * @returns an error if user does not have the required role
 */
export const checkRole = (requiredRoles) => {
  return (req, res, next) => {

    const userRole = req.session.user.role;
    if (!requiredRoles.includes(userRole)) {
      return res.status(403).json({ message: 'Forbidden - Insufficient permissions' });
    }

    next();
  };
};