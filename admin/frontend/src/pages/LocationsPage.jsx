import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function LocationsPage() {
  const { user, locations } = useAuth();

  return (
    <div className="container">
      <div className="portal-eyebrow">
        <span className="portal-eyebrow__rule" aria-hidden="true" />
        <span>Select Operational Branch</span>
      </div>
      <h1 className="portal-title">Export Operations Locations</h1>
      <p className="portal-subtitle">
        Welcome back, {user?.name}. Choose a branch below to preview Excel
        workbooks, process FCL/LCL shipment sheets, and review upload records.
      </p>

      {locations.length === 0 ? (
        <div className="panel-card">
          <p className="empty-state">
            No active operational locations found in the database.
          </p>
        </div>
      ) : (
        <div className="locations-grid">
          {locations.map((loc) => (
            <Link
              key={loc.id}
              to={`/locations/${loc.code}/upload`}
              className="location-tile"
            >
              <div>
                <div className="location-tile__top">
                  <span className="location-code">
                    <span className="location-code__dot" aria-hidden="true" />
                    {loc.code}
                  </span>
                  <span className="location-tile__icon" aria-hidden="true">
                    <MapPin size={20} strokeWidth={1.75} />
                  </span>
                </div>

                <h2 className="location-tile__name">{loc.name}</h2>

                {loc.ports?.length > 0 ? (
                  <>
                    <div className="location-tile__ports-label">
                      Ports of Loading
                    </div>
                    <div className="location-tile__ports">
                      {loc.ports.map((port) => (
                        <span key={port.id} className="port-chip">
                          {port.name}
                        </span>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>

              <div className="location-tile__cta">
                <span>Open Upload Desk</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default LocationsPage;
