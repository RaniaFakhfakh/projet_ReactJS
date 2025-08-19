import React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { useShoppingCart } from "use-shopping-cart";
import { Link } from "react-router-dom";

const PdfCart = () => {
  const { cartDetails, totalPrice } = useShoppingCart();

  const generatePDF = (tableRows, columns, isLandscape) => {
    const doc = new jsPDF({
      orientation: isLandscape ? "landscape" : "portrait",
    });

    doc.autoTable({
      head: [columns], // The column headers should be an array of strings
      body: tableRows,
      startY: 20,
      headStyles: {
        fillColor: [241, 196, 15],
        fontSize: 12,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: "auto", halign: "center", fontStyle: "bold" },
        1: { cellWidth: 30, halign: "center" },
        2: { cellWidth: 30, halign: "center" },
        3: { cellWidth: 30, halign: "center" },
      },
      styles: {
        valign: "middle",
      },
    });

    const date = new Date().toISOString().split("T")[0]; // Generate a proper date string
    doc.text(`Total: ${totalPrice.toFixed(3)} TND`, 14, 15);
    doc.save(`report_${date}.pdf`);
  };

  const columnsPDF = ["Désignation", "Quantité", "Prix", "S/Total"];

  return (
    <div>
      <button
        className="btn"
        style={{
          backgroundColor: "#ff4081",
          color: "white",
          borderRadius: "20px",
          border: "none",
          padding: "10px 20px",
          fontWeight: "bold",
        }}
        onClick={() => {
          const cartItems = Object.values(cartDetails);
          generatePDF(
            cartItems.map((item) => [
              item.title,
              item.quantity,
              item.price.toFixed(2),
              (item.price * item.quantity).toFixed(2),
            ]),
            columnsPDF,
            true
          );
        }}
      >
        DOWNLOAD PDF
      </button>
      <Link
        className="btn btn-outline-danger"
        style={{ borderRadius: "20px", marginLeft: "10px" }}
        to="/cart"
      >
        Go to Cart
      </Link>
    </div>
  );
};

export default PdfCart;
