import {
  ensureDatabaseIndexes,
  getRegistrationsCollection,
  type RegistrationDocument,
} from "@/lib/database";
import { registrationSchema } from "@/lib/validation";

export async function createRegistration(payload: unknown) {
  // Validate before touching the database so a connection problem can never
  // mask (or be reported instead of) a field error.
  const values = registrationSchema.parse(payload);

  await ensureDatabaseIndexes();
  const registrations = await getRegistrationsCollection();
  const now = new Date();

  await registrations.insertOne({
    fullName: values.fullName,
    email: values.email.toLowerCase(),
    mobile: values.mobile,
    speciality: values.speciality,
    state: values.state,
    city: values.city,
    createdAt: now,
    updatedAt: now,
  });

  return { ok: true as const };
}

export async function getRegistrationDashboardData() {
  await ensureDatabaseIndexes();
  const registrations = await getRegistrationsCollection();

  const [totalRegistrations, rows] = await Promise.all([
    registrations.countDocuments({}),
    registrations
      .find({})
      .project<RegistrationDocument>({
        _id: 1,
        fullName: 1,
        email: 1,
        mobile: 1,
        speciality: 1,
        state: 1,
        city: 1,
        createdAt: 1,
        updatedAt: 1,
      })
      .sort({ createdAt: -1 })
      .toArray(),
  ]);

  return {
    totalRegistrations,
    registrations: rows.map((row) => ({
      id: row._id?.toString() ?? "",
      fullName: row.fullName,
      email: row.email,
      mobile: row.mobile,
      speciality: row.speciality,
      state: row.state,
      city: row.city ?? "",
      createdAt: row.createdAt,
    })),
  };
}
