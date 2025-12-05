import React from "react";
import TerraNavbar from "../pages/NavBar";
import Footer from "./Footer";

export default function ReturnPolicy() {
  return (
    <>
    <TerraNavbar/>
      <div className="bg-gray-50 min-h-screen p-4 flex justify-center">
        <div className="bg-white rounded-lg p-6 max-w-3xl w-full border border-gray-200">
          <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">Terra – Return & Replacement Policy</h1>

          <p className="text-gray-700 mb-6 leading-relaxed text-sm">
            At <strong>Terra</strong>, we aim to provide the best quality pets, plants, aquatics, and other related
            products. If you are not satisfied with your purchase, the following return policy applies.
          </p>

          {/* Simple Section Title */}
          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">1. General Return Policy (Non-Live Products)</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>Returns accepted within <strong>7 days</strong> of delivery.</li>
            <li>Products must be unused and in original packaging.</li>
            <li>Refunds processed within 5–7 business days post-inspection.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">2. Live Animals Return Policy (Pets)</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>No returns or exchanges once delivered.</li>
            <li>48-hour health guarantee with required photo/video proof.</li>
            <li>Possible replacement or refund after verification.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">3. Live Plants Return Policy</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>48-hour return window for damaged or incorrect plants.</li>
            <li>Natural variations in size and color are not eligible.</li>
            <li>Refund or replacement based on availability.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">4. Aquatics Return Policy</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>Issues must be reported within 24 hours.</li>
            <li>DOA must include video proof within 2–3 hours of delivery.</li>
            <li>Refund or replacement may be provided.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">5. Return Process</h2>
          <ol className="list-decimal ml-5 text-gray-700 text-sm space-y-1">
            <li>Submit request via Orders → Return/Replace or email support.</li>
            <li>Verification within 24–48 hours.</li>
            <li>Pickup/drop-off arranged for non-live items.</li>
            <li>Refund issued after inspection.</li>
          </ol>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">6. Cancellations</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>Cancelable before shipping.</li>
            <li>Live items cannot be cancelled after dispatch.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">7. Non-Returnable Items</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>Gift cards</li>
            <li>Downloadable items</li>
            <li>Used grooming/hygiene products</li>
            <li>Clearance items</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">8. Customer Responsibilities</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
            <li>Provide correct delivery details.</li>
            <li>Handle live items responsibly.</li>
            <li>Submit valid proof for damage/DOA claims.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">9. Terra’s Commitment</h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            We ensure ethical sourcing, safe packaging, and transparent customer support. Your
            satisfaction is important to us.
          </p>
        </div>
      </div>
      <Footer/>
    </>
  );
}
