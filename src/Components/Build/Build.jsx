import Card from "../Card/Card";
import { FiServer } from "react-icons/fi";
import { LuLayers } from "react-icons/lu";
import "./Build.css";

function Build() {
  return (
    <section className="build">
      <div className="build-container">
        <div className="build-left">
          <h2 className="build-title">
            We build for clients.
            <div className="build-subtitle">We build for ourselves.</div>
          </h2>

          <p className="build-description">
            Unlike traditional agencies that only build client work, we operate
            a hybrid model. We engineer, launch, and scale our own commercial
            SaaS products, like the Invoiss platform.
          </p>

          <div className="build-quote">
            <p>
              When you hire us to build your CRM or Ecommerce platform, it is
              built using the exact same robust architectures, database schemas,
              and security standards we use to run our own businesses.
            </p>
          </div>
        </div>

        <div className="build-right">
          <Card
            icon={FiServer}
            title="Agency Delivery"
            description="Custom CRMs, Dashboards, and Management Systems built to your exact specifications."
          />

          <Card
            icon={LuLayers}
            title="In-House Products"
            description="Scalable B2B tools like Invoiss, continuously updated and maintained by our core engineering team."
          />
        </div>
      </div>
    </section>
  );
}

export default Build;
