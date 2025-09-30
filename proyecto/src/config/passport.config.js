import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";

const JWT_SECRET = "secretCoder"; // ⚠️ más adelante podés moverlo a .env

// Estrategia con JWT
const initializePassport = () => {
  passport.use("jwt", new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // lee el token del header
      secretOrKey: JWT_SECRET
    },
    async (jwt_payload, done) => {
      try {
        // jwt_payload.user son los datos que guardamos en el token
        return done(null, jwt_payload.user);
      } catch (error) {
        return done(error);
      }
    }
  ));
};

export default initializePassport;
