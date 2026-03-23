/* eslint-disable react/prop-types */

const ForecastDayDetails = ({
  selectedDay,
  setSelectedDay,
  unit,
  windUnit,
}) => {
  const humidity = selectedDay.humidities?.[0] ?? "N/A";
  const rain = selectedDay.rains?.[0] ?? 0;
  const wind = selectedDay.winds?.[0] ?? "N/A";
  const temp = selectedDay.temperatures?.[0]?.toFixed(1) ?? "N/A";

  const items = [
    { icon: "🌡️", label: "Temperature", value: `${temp} ${unit}` },
    { icon: "💧", label: "Humidity", value: `${humidity}%` },
    { icon: "🌧️", label: "Rain", value: rain > 0 ? `${rain} mm` : "No rain" },
    { icon: "💨", label: "Wind Speed", value: `${wind} ${windUnit}` },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 3000,
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div
        style={{
          background: "#0d1c2e",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: 20,
          width: "90%",
          maxWidth: 400,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 22px",
            background: "linear-gradient(135deg, #0f2744, #162d4a)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "1.1rem",
              fontWeight: 900,
              color: "#f5a623",
            }}
          >
            {selectedDay.date}
          </h2>
          <button
            onClick={() => setSelectedDay(null)}
            style={{
              background: "rgba(255,255,255,0.10)",
              border: "none",
              color: "rgba(255,255,255,0.6)",
              fontSize: "1rem",
              width: 30,
              height: 30,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(245,166,35,0.2)";
              e.target.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255,255,255,0.10)";
              e.target.style.color = "rgba(255,255,255,0.6)";
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div
          style={{
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "11px 14px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 13,
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateX(4px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateX(0)")
              }
            >
              <div
                style={{
                  fontSize: "1.3rem",
                  width: 42,
                  height: 42,
                  background: "rgba(255,255,255,0.07)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.42)",
                    marginBottom: 3,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 900,
                    color: "#fff",
                  }}
                >
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ForecastDayDetails;
