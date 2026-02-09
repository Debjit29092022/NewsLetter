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
function AroundTheWorld() {
  const router = useRouter();
  const [response, setresponse] = useState();
  useEffect(() => {
    prevList("Around The World", 1);
  }, []);

  const prevList = async (region, page) => {
    try {
      const res = await API.prevList(region, page);
      setresponse(res?.data?.result);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <Header />
      <Row className="container">
        <Col
          lg={22}
          className="back-btn-holder mt-20"
          onClick={() => router.back()}
        >
          <ArrowLeftOutlined /> <span className="back-btn">Back</span>
        </Col>
        <Col xs={24} className="mt-40">
          <LegalUpdates
            // region={"Around The World"}
            share={false}
            data={response}
            heading={"AROUND THE WORLD"}
          />
        </Col>
        <Col>
          <PreviousUpdates heading={"PREVIOUS AROUND THE WORLD"} />
        </Col>
      </Row>
      <StayUpdate />
      <Footer />
    </div>
  );
}

export default AroundTheWorld;
