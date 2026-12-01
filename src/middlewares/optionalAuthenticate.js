import passport from "passport"

export const optionalAuthenticate = (req, res, next) => {
    passport.authenticate("current", { session: false }, (err, user) => {
        if (!err && user) {
            req.user = user
        }
        next()
    })(req, res, next)
}
