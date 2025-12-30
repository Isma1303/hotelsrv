import { Router } from "express";
import userRoute from "../users/user.route.ts";
import roleRoute from "../roles/role.route.ts";
import hotelRoute from "../hotel/hotel.route.ts";
import roomRoute from "../rooms/room.route.ts";
import amenitieRoute from "../amenities/amenitie.route.ts";
import profileRoute from "../profile/profile.route.ts";
import ratingRoute from "../rating/rating.route.ts";
import reservationRoute from "../reservations/reservation/reservation.route.ts";
import reservationStatusRoute from "../reservations/reservation_status/reservation_status.route.ts";
import reservationUserHistoryRoute from "../reservations/reservation_user_history/reservation_user_history.route.ts";
import quoteStatusRoute from "../invoice/quote_status/quote_status.route.ts";
import dashboardRoute from "../dashboard/dashboard.route.ts";
import { authMiddleware } from "./middlewares/auth.middleware.ts";

const router = Router();

router.use(userRoute.endpoint, userRoute.router);
router.use(authMiddleware());
router.use(roleRoute.endpoint, roleRoute.router);
router.use(hotelRoute.endpoint, hotelRoute.router);
router.use(roomRoute.endpoint, roomRoute.router);
router.use(amenitieRoute.endpoint, amenitieRoute.router);
router.use(profileRoute.endpoint, profileRoute.router);
router.use(ratingRoute.endpoint, ratingRoute.router);
router.use(reservationRoute.endpoint, reservationRoute.router);
router.use(reservationStatusRoute.endpoint, reservationStatusRoute.router);
router.use(
  reservationUserHistoryRoute.endpoint,
  reservationUserHistoryRoute.router
);
router.use(quoteStatusRoute.endpoint, quoteStatusRoute.router);
router.use(dashboardRoute.endpoint, dashboardRoute.router);

export default router;
