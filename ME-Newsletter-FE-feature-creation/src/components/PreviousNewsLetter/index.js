import { Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import Dots from "../../Assest/home/dots.svg";
import AroundTheWorldCard from "../Card/AroundTheWorld/index";
import SmallCard from "../Card/SmallCard";
function PreviousNewsletter() {
  return (
    <div>
      <Row
        className=" container
       around-the-world-main-container"
      >
        <Col xs={24}>
          <Image src={Dots} />
        </Col>
        <Col xs={24} className="heading">
          PREVIOUS NEWSLETTERS
        </Col>
        <Col xs={24} lg={12} className="mt-40">
          <SmallCard />
        </Col>
        <Col xs={24} lg={12} className="mt-40">
          <SmallCard />
        </Col>
        <Col xs={24} lg={12} className="mt-20">
          <SmallCard />
        </Col>
        <Col xs={24} lg={12} className="mt-20">
          <SmallCard />
        </Col>
      </Row>
    </div>
  );
}

export default PreviousNewsletter;
