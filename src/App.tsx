function App() {
  const products = [
    {
      name: "Sandwich Mix Hạt",
      image: "https://i.postimg.cc/GmbQ0wqm/Sandwich.jpg",
      desc: "Bánh sandwich handmade kết hợp nhiều loại hạt dinh dưỡng, mềm thơm tự nhiên.",
    },
    {
      name: "Sourdough Bread",
      image: "https://i.postimg.cc/rpFQ4X4m/Sourdough.jpg",
      desc: "Bánh mì sourdough lên men tự nhiên, vỏ giòn, ruột mềm, vị chua nhẹ đặc trưng.",
    },
    {
      name: "Khô Gà Lá Chanh",
      image: "https://i.postimg.cc/WzRGXQdz/khoga.jpg",
      desc: "Đậm vị handmade, thơm lá chanh, cay nhẹ hấp dẫn.",
    },
  ];

  return (
    <div
      style={{
        background: "#f7f1e8",
        minHeight: "100vh",
        color: "#4b3425",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* HERO */}
      <div
        style={{
          width: "100%",
          background: "#1f1712",
        }}
      >
        <img
          src="https://i.postimg.cc/W3FkQjCD/Banner2.jpg"
          alt="Banner"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </div>

      {/* STORY */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "30px",
          }}
        >
          Hương vị handmade từ căn bếp nhỏ
        </h2>

        <p
          style={{
            lineHeight: "2",
            fontSize: "20px",
            color: "#6a5142",
          }}
        >
          MỘC mang đến những món ăn handmade được làm mới mỗi ngày,
          từ bánh mì thủ công đến các món homemade đậm vị nhà làm.
          Chúng tôi tập trung vào nguyên liệu sạch, hương vị tự nhiên
          và trải nghiệm gần gũi như những căn bếp gia đình xưa.
        </p>
      </div>

      {/* PRODUCTS */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "60px",
          }}
        >
          Sản phẩm nổi bật
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: "35px",
          }}
        >
          {products.map((p, i) => (
            <div
              key={i}
              style={{
                background: "white",
                borderRadius: "22px",
                overflow: "hidden",
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "320px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "28px" }}>
                <h3
                  style={{
                    fontSize: "30px",
                    marginBottom: "15px",
                  }}
                >
                  {p.name}
                </h3>

                <p
                  style={{
                    lineHeight: "1.9",
                    color: "#6a5142",
                    fontSize: "17px",
                  }}
                >
                  {p.desc}
                </p>

                {/* BUTTONS */}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginTop: "25px",
                  }}
                >
                  {/* ZALO */}
                  <a
                    href="https://zalo.me/0918206976"
                    target="_blank"
                    style={{
                      flex: 1,
                      padding: "15px",
                      borderRadius: "14px",
                      background: "#4b3425",
                      color: "white",
                      fontSize: "16px",
                      textAlign: "center",
                      textDecoration: "none",
                      boxSizing: "border-box",
                    }}
                  >
                    Zalo
                  </a>

                  {/* FORM */}
                  <a
                    href="https://docs.google.com/forms/d/1Jm1PFfAsmwcAnpO66temK6Vwsa1Nm2lViiFeNqgXurU/edit"
                    target="_blank"
                    style={{
                      flex: 1,
                      padding: "15px",
                      borderRadius: "14px",
                      border: "1px solid #4b3425",
                      background: "white",
                      color: "#4b3425",
                      fontSize: "16px",
                      textAlign: "center",
                      textDecoration: "none",
                      boxSizing: "border-box",
                    }}
                  >
                    Đặt Form
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PROCESS */}
      <div
        style={{
          background: "#efe4d6",
          marginTop: "100px",
          padding: "90px 20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "60px",
          }}
        >
          Handmade mỗi ngày
        </h2>

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "25px",
          }}
        >
          {[
            {
              title: "🌾 Nguyên liệu sạch",
              desc: "Chọn lọc nguyên liệu kỹ lưỡng mỗi ngày.",
            },
            {
              title: "🥖 Handmade thủ công",
              desc: "Làm thủ công với sự chăm chút trong từng công đoạn.",
            },
            {
              title: "📦 Đóng gói cẩn thận",
              desc: "Đảm bảo sạch sẽ và giữ trọn hương vị.",
            },
            {
              title: "🛵 Giao tận nơi",
              desc: "Giao hàng nhanh chóng tại Đà Nẵng.",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: "35px 25px",
                borderRadius: "18px",
                textAlign: "center",
              }}
            >
              <h3 style={{ fontSize: "24px" }}>{item.title}</h3>

              <p
                style={{
                  marginTop: "15px",
                  lineHeight: "1.8",
                  color: "#6a5142",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <div
        style={{
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "20px",
          }}
        >
          Kết nối với MỘC
        </h2>

        <p
          style={{
            fontSize: "20px",
            color: "#6a5142",
            marginBottom: "40px",
          }}
        >
          Homemade Bakery & Food
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://zalo.me/0918206976"
            target="_blank"
            style={{
              padding: "14px 30px",
              borderRadius: "12px",
              background: "#4b3425",
              color: "white",
              textDecoration: "none",
            }}
          >
            Zalo
          </a>

          <a
            href="https://www.facebook.com/minhhoa.hoang"
            target="_blank"
            style={{
              padding: "14px 30px",
              borderRadius: "12px",
              background: "#4b3425",
              color: "white",
              textDecoration: "none",
            }}
          >
            Facebook
          </a>

          <a
            href="#"
            style={{
              padding: "14px 30px",
              borderRadius: "12px",
              background: "#4b3425",
              color: "white",
              textDecoration: "none",
            }}
          >
            TikTok
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          background: "#2f2119",
          color: "white",
          textAlign: "center",
          padding: "35px",
          marginTop: "40px",
        }}
      >
        <h3
          style={{
            marginBottom: "10px",
            fontSize: "28px",
          }}
        >
          MỘC
        </h3>

        <p>Homemade Bakery & Food</p>

        <p
          style={{
            marginTop: "20px",
            opacity: 0.7,
            fontSize: "14px",
          }}
        >
          © 2026 MỘC
        </p>
      </div>
    </div>
  );
}

export default App;