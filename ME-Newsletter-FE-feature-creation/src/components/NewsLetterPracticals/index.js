import { Col, Row } from "antd";
import React from "react";
import Dots from "@/Assest/home/dots.svg";
import Image from "next/image";
import PracticalCard from "@/components/Card/practicals/index";
function NewsLetterPracticals({ data }) {
  return (
    <div>
      <Row className="practicals-main-row">
        <Col xs={24}>
          <Image src={Dots} />
        </Col>
        <Col xs={24} className="heading">
          PRACTICALS
        </Col>
        <Col xs={24} className="practicals-card-holder">
          <PracticalCard NoCollapse cardData={data} />
        </Col>
      </Row>
    </div>
  );
}

export default NewsLetterPracticals;
