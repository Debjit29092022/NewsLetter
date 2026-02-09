import React, { useEffect, useState } from "react";
import LegalUpdates from "@/components/Updates/index";
import UpdateCard from "@/components/Card/UpdateCard";
import { Col, Row } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import Header from "@/components/header/header";
import PreviousUpdates from "@/components/previousUpdates";
import StayUpdate from "@/components/StayUpdate/index";
import Footer from "@/components/Footer";
import API from "@/api/API";
import { useRouter } from "next/router";
function Legalupdates() {
  const router = useRouter();
  const [response, setresponse] = useState();
  useEffect(() => {
    updateLists(1);
  }, []);

  const updateLists = async () => {
    try {
      const res = await API.updateLists(1);
      setresponse(res?.data?.updates);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Header />
      <Row className="container">
        <Col lg={22} className="back-btn-holder mt-20">
          <ArrowLeftOutlined />{" "}
          <span onClick={() => router.back()} className="back-btn">
            Back
          </span>
        </Col>
        <Col xs={24} className="mt-40">
          <LegalUpdates
            region={"MiddleEast"}
            data={response}
            heading={"UPDATES"}
          />
        </Col>
        <Col>
          <PreviousUpdates heading={"PREVIOUS UPDATES"} />
        </Col>
      </Row>
      <StayUpdate />
      <Footer />
    </div>
  );
}

export default Legalupdates;
