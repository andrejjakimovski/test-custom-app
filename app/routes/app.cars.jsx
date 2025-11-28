import { useLoaderData, useSubmit, useNavigation } from "react-router";
import { authenticate } from "../shopify.server";
import { PrismaClient } from "@prisma/client";
import { useState, useCallback } from "react";

const prisma = new PrismaClient();

export const loader = async ({ request }) => {
  await authenticate.admin(request);

  const url = new URL(request.url);
  const searchQuery = url.searchParams.get("search") || "";
  const sortBy = url.searchParams.get("sortBy") || "id";
  const sortDirection = url.searchParams.get("sortDirection") || "asc";
  const fuelTypeFilter = url.searchParams.get("fuelType") || "";

  // Build the where clause for filtering
  const where = {};
  
  if (searchQuery) {
    where.OR = [
      { brand: { contains: searchQuery, mode: "insensitive" } },
      { licensePlace: { contains: searchQuery, mode: "insensitive" } },
      { driverName: { contains: searchQuery, mode: "insensitive" } },
    ];
  }

  if (fuelTypeFilter) {
    where.fuelType = {
      name: fuelTypeFilter
    };
  }

  // Fetch cars with fuel types
  const cars = await prisma.car.findMany({
    where,
    include: {
      fuelType: true,
    },
    orderBy: {
      [sortBy]: sortDirection,
    },
  });

  // Fetch all fuel types for filter options
  const fuelTypes = await prisma.carFuelType.findMany({
    select: { name: true },
  });

  return {
    cars,
    fuelTypes: fuelTypes.map(ft => ft.name),
    searchQuery,
    sortBy,
    sortDirection,
    fuelTypeFilter,
  };
};

export default function CarsPage() {
  const { cars, fuelTypes, searchQuery, sortBy, sortDirection, fuelTypeFilter } =
    useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  const [search, setSearch] = useState(searchQuery);
  const [selectedFuelType, setSelectedFuelType] = useState(fuelTypeFilter);

  const handleSearchChange = useCallback((value) => {
    setSearch(value);
    const formData = new FormData();
    formData.append("search", value);
    if (selectedFuelType) formData.append("fuelType", selectedFuelType);
    submit(formData, { method: "get" });
  }, [submit, selectedFuelType]);

  const handleSort = useCallback((column) => {
    const newDirection =
      sortBy === column && sortDirection === "asc" ? "desc" : "asc";
    const formData = new FormData();
    formData.append("sortBy", column);
    formData.append("sortDirection", newDirection);
    if (search) formData.append("search", search);
    if (selectedFuelType) formData.append("fuelType", selectedFuelType);
    submit(formData, { method: "get" });
  }, [submit, sortBy, sortDirection, search, selectedFuelType]);

  const handleFuelTypeFilter = useCallback((value) => {
    setSelectedFuelType(value);
    const formData = new FormData();
    if (value) formData.append("fuelType", value);
    if (search) formData.append("search", search);
    submit(formData, { method: "get" });
  }, [submit, search]);

  const clearFilters = useCallback(() => {
    setSelectedFuelType("");
    setSearch("");
    submit(new FormData(), { method: "get" });
  }, [submit]);

  return (
    <s-page heading="Cars Management">
      <s-section>
        <s-stack direction="block" gap="base">
          {/* Search Bar */}
          <s-stack direction="inline" gap="base" alignment="center">
            <div style={{ flex: 1 }}>
              <s-text-field
                label="Search"
                value={search}
                onInput={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by brand, license plate, or driver name"
                clearButton
                onClear={() => handleSearchChange("")}
              />
            </div>
          </s-stack>

          {/* Filters */}
          <s-stack direction="inline" gap="base" alignment="center">
            <s-text variant="headingSm">Filter by Fuel Type:</s-text>
            {fuelTypes.map((fuelType) => (
              <s-button
                key={fuelType}
                variant={selectedFuelType === fuelType ? "primary" : "secondary"}
                onClick={() =>
                  handleFuelTypeFilter(selectedFuelType === fuelType ? "" : fuelType)
                }
              >
                {fuelType}
              </s-button>
            ))}
            {selectedFuelType && (
              <s-button onClick={clearFilters}>Clear Filters</s-button>
            )}
          </s-stack>

          {/* Data Table */}
          <s-box borderWidth="base" borderRadius="base">
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #e1e3e5" }}>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "#f6f6f7",
                    }}
                    onClick={() => handleSort("id")}
                  >
                    <s-stack direction="inline" gap="extraTight" alignment="center">
                      <s-text variant="headingSm">ID</s-text>
                      {sortBy === "id" && (
                        <s-text>
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </s-text>
                      )}
                    </s-stack>
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "#f6f6f7",
                    }}
                    onClick={() => handleSort("brand")}
                  >
                    <s-stack direction="inline" gap="extraTight" alignment="center">
                      <s-text variant="headingSm">Brand</s-text>
                      {sortBy === "brand" && (
                        <s-text>
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </s-text>
                      )}
                    </s-stack>
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "#f6f6f7",
                    }}
                    onClick={() => handleSort("licensePlace")}
                  >
                    <s-stack direction="inline" gap="extraTight" alignment="center">
                      <s-text variant="headingSm">License Plate</s-text>
                      {sortBy === "licensePlace" && (
                        <s-text>
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </s-text>
                      )}
                    </s-stack>
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "#f6f6f7",
                    }}
                    onClick={() => handleSort("year")}
                  >
                    <s-stack direction="inline" gap="extraTight" alignment="center">
                      <s-text variant="headingSm">Year</s-text>
                      {sortBy === "year" && (
                        <s-text>
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </s-text>
                      )}
                    </s-stack>
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "#f6f6f7",
                    }}
                    onClick={() => handleSort("driverName")}
                  >
                    <s-stack direction="inline" gap="extraTight" alignment="center">
                      <s-text variant="headingSm">Driver Name</s-text>
                      {sortBy === "driverName" && (
                        <s-text>
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </s-text>
                      )}
                    </s-stack>
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "left",
                      background: "#f6f6f7",
                    }}
                  >
                    <s-text variant="headingSm">Fuel Type</s-text>
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan="6" style={{ padding: "24px", textAlign: "center" }}>
                      <s-text>Loading...</s-text>
                    </td>
                  </tr>
                ) : cars.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: "24px", textAlign: "center" }}>
                      <s-text>No cars found</s-text>
                    </td>
                  </tr>
                ) : (
                  cars.map((car) => (
                    <tr
                      key={car.id}
                      style={{
                        borderBottom: "1px solid #e1e3e5",
                      }}
                    >
                      <td style={{ padding: "12px" }}>
                        <s-text>{car.id}</s-text>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <s-text variant="bodyMd" fontWeight="semibold">
                          {car.brand}
                        </s-text>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <s-text>{car.licensePlace}</s-text>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <s-text>{car.year}</s-text>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <s-text>{car.driverName || "-"}</s-text>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <s-badge>{car.fuelType.name}</s-badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </s-box>

          {/* Summary */}
          <s-text variant="bodySm" tone="subdued">
            Showing {cars.length} {cars.length === 1 ? "car" : "cars"}
            {selectedFuelType && ` with ${selectedFuelType} fuel type`}
          </s-text>
        </s-stack>
      </s-section>
    </s-page>
  );
}

