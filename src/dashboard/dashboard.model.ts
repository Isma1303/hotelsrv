import { Model } from "../system/model.ts";
import knexConfig from "../system/configs/knex.ts";
import type {
  IDashboard,
  IDashboardNew,
  IDashboardUpdate,
} from "./dashboard.interface.ts";

export class DashboardModel extends Model<
  IDashboard,
  IDashboardNew,
  IDashboardUpdate
> {
  protected pool() {
    const builder = knexConfig(this.tableName);
    const scoped = this.schemaName
      ? builder.withSchema(this.schemaName)
      : builder;
    return this.tableAlias ? scoped.as(this.tableAlias) : scoped;
  }
  constructor() {
    super({
      tableName: "dashboard",
    });
  }

  public async getKPIValues() {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const getCurrentMonthFirstDay = firstDay.toISOString().split("T")[0];
    const getCurrentMonthLastDay = lastDay.toISOString().split("T")[0];
    try {
      const reservationsCountQuery = knexConfig.raw(
        `select count(*) from reservations.reservation 
        where check_in >= DATE '${getCurrentMonthFirstDay}' and check_out <= DATE '${getCurrentMonthLastDay}' `
      );

      const ocupationCountQuery = knexConfig.raw(
        `select COUNT(*) from hotel.rooms
        where is_available = false`
      );

      const monthSummaryQuery = knexConfig.raw(
        `SELECT 
        COALESCE(SUM(q.total), 0) AS total
        FROM invoice."quote" AS q
        JOIN invoice.quote_status AS qs 
        ON q.quote_status_id = qs.quote_status_id 
        WHERE qs.quote_status_nm ILIKE '%confirmad%'
        AND q.check_in  >= date_trunc('month', CURRENT_DATE)
        AND q.check_out  <  (date_trunc('month', CURRENT_DATE) + INTERVAL '1 month');`
      );

      const pendingInvoicesQuery = knexConfig.raw(
        `SELECT COUNT(*)
            FROM invoice."quote" AS q
            LEFT JOIN invoice.quote_status AS qs 
            ON q.quote_status_id = qs.quote_status_id 
            WHERE qs.quote_status_nm ILIKE '%pendiente%';`
      );

      const reservationsCount = await reservationsCountQuery;
      const ocupationCount = await ocupationCountQuery;
      const monthSummary = await monthSummaryQuery;
      const pendingInvoices = await pendingInvoicesQuery;

      return {
        reservationsCount: reservationsCount.rows[0].count,
        ocupationCount: ocupationCount.rows[0].count,
        monthSummary: monthSummary.rows[0].total,
        pendingInvoices: pendingInvoices.rows[0].count,
      };
    } catch (error) {
      throw new Error("Error fetching KPI values: " + (error as Error).message);
    }
  }
}
