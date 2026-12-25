import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const hospitalManagementRoutes: RouteItem[] = [
  {
    id: "189",
    path: route.patients,
    name: "Patients",
    element: lazyRoute(
      () => import("../../views/hospital-management/patients/patients"),
      "blank",
    ),
    meta_title: "Patients",
  },
  {
    id: "190",
    path: route.patientAdd,
    name: "PatientAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/patients/patientAdd"),
      "blank",
    ),
    meta_title: "Add Patient",
  },
  {
    id: "191",
    path: route.patientEdit,
    name: "PatientEdit",
    element: lazyRoute(
      () => import("../../views/hospital-management/patients/patientEdit"),
      "blank",
    ),
    meta_title: "Edit Patient",
  },
  {
    id: "192",
    path: route.patientProfile,
    name: "PatientProfile",
    element: lazyRoute(
      () => import("../../views/hospital-management/patients/patientProfile"),
      "blank",
    ),
    meta_title: "Patient Profile",
  },
  {
    id: "193",
    path: route.doctorDirectory,
    name: "DoctorDirectory",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/doctor-directory/doctorDirectory"),
      "blank",
    ),
    meta_title: "Doctors",
  },
  {
    id: "194",
    path: route.doctorAdd,
    name: "DoctorAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/doctor-directory/doctorAdd"),
      "blank",
    ),
    meta_title: "Add Doctor",
  },
  {
    id: "195",
    path: route.doctorProfile,
    name: "DoctorProfile",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/doctor-directory/doctorProfile"),
      "blank",
    ),
    meta_title: "Doctor Profile",
  },
  {
    id: "196",
    path: route.doctorReviews,
    name: "DoctorReviews",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/doctor-directory/doctorReviews"),
      "blank",
    ),
    meta_title: "Doctor Reviews",
  },
  {
    id: "197",
    path: route.doctorSchedule,
    name: "DoctorSchedule",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/doctor-directory/doctorSchedule"),
      "blank",
    ),
    meta_title: "Doctor Schedule",
  },
  {
    id: "198",
    path: route.consultation,
    name: "Consultation",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/doctor-directory/consultation"),
      "blank",
    ),
    meta_title: "Consultation",
  },
  {
    id: "199",
    path: route.appointments,
    name: "Appointments",
    element: lazyRoute(
      () => import("../../views/hospital-management/appointments/appointments"),
      "blank",
    ),
    meta_title: "Appointments",
  },
  {
    id: "200",
    path: route.appointmentAdd,
    name: "AppointmentAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/appointments/appointmentAdd"),
      "blank",
    ),
    meta_title: "Add Appointment",
  },
  {
    id: "201",
    path: route.floorLayout,
    name: "FloorLayout",
    element: lazyRoute(
      () => import("../../views/hospital-management/floor-layout/floorLayout"),
      "blank",
    ),
    meta_title: "Wards & Beds",
  },
  {
    id: "202",
    path: route.bedAllocation,
    name: "BedAllocation",
    element: lazyRoute(
      () => import("../../views/hospital-management/floor-layout/bedAllocation"),
      "blank",
    ),
    meta_title: "Bed Allocation",
  },
  {
    id: "203",
    path: route.bedCleaning,
    name: "BedCleaning",
    element: lazyRoute(
      () => import("../../views/hospital-management/floor-layout/bedCleaning"),
      "blank",
    ),
    meta_title: "Cleaning",
  },
  {
    id: "204",
    path: route.cleaningLogAdd,
    name: "CleaningLogAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/floor-layout/cleaningLogAdd"),
      "blank",
    ),
    meta_title: "Log Cleaning",
  },
  {
    id: "205",
    path: route.medicineCatalog,
    name: "MedicineCatalog",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/medicineCatalog"),
      "blank",
    ),
    meta_title: "Medicine Catalog",
  },
  {
    id: "206",
    path: route.medicineAdd,
    name: "MedicineAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/medicine-catalog/medicineAdd"),
      "blank",
    ),
    meta_title: "Add Medicine",
  },
  {
    id: "207",
    path: route.medicineBatches,
    name: "MedicineBatches",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/medicineBatches"),
      "blank",
    ),
    meta_title: "Batches",
  },
  {
    id: "208",
    path: route.pharmacyPurchaseOrders,
    name: "PharmacyPurchaseOrders",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacyPurchaseOrders"),
      "blank",
    ),
    meta_title: "Purchase Orders",
  },
  {
    id: "209",
    path: route.pharmacyPurchaseOrderAdd,
    name: "PharmacyPurchaseOrderAdd",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacyPurchaseOrderAdd"),
      "blank",
    ),
    meta_title: "Add Purchase Order",
  },
  {
    id: "210",
    path: route.pharmacyPurchaseOrderView,
    name: "PharmacyPurchaseOrderView",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacyPurchaseOrderView"),
      "blank",
    ),
    meta_title: "Purchase Order",
  },
  {
    id: "211",
    path: route.pharmacyInventory,
    name: "PharmacyInventory",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacyInventory"),
      "blank",
    ),
    meta_title: "Pharmacy Inventory",
  },
  {
    id: "212",
    path: route.pharmacySuppliers,
    name: "PharmacySuppliers",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacySuppliers"),
      "blank",
    ),
    meta_title: "Suppliers",
  },
  {
    id: "213",
    path: route.pharmacySupplierAdd,
    name: "PharmacySupplierAdd",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/medicine-catalog/pharmacySupplierAdd"),
      "blank",
    ),
    meta_title: "Add Supplier",
  },
  {
    id: "214",
    path: route.emergency,
    name: "Emergency",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/ambulance/emergency/emergency"),
      "blank",
    ),
    meta_title: "Emergency",
  },
  {
    id: "215",
    path: route.emergencyCaseAdd,
    name: "EmergencyCaseAdd",
    element: lazyRoute(
      () =>
        import("../../views/hospital-management/ambulance/emergency/emergencyCaseAdd"),
      "blank",
    ),
    meta_title: "Log Emergency Case",
  },
  {
    id: "216",
    path: route.billing,
    name: "Billing",
    element: lazyRoute(
      () => import("../../views/hospital-management/billing/billing"),
      "blank",
    ),
    meta_title: "Billing",
  },
  {
    id: "217",
    path: route.hospitalInvoiceAdd,
    name: "HospitalInvoiceAdd",
    element: lazyRoute(
      () => import("../../views/hospital-management/billing/hospitalInvoiceAdd"),
      "blank",
    ),
    meta_title: "New Invoice",
  },
];
