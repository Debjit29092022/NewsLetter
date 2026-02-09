import { Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import cover from "../../Assest/NewsLetterTitle/Cover.svg";
function NewsletterTitle() {
  return (
    <div>
      <Row className="container main-container-newsletter-title" align="middle">
        <Col xs={0} lg={10}>
          <Image className="w-100 h-100" src={cover}></Image>
        </Col>
        <Col xs={0} lg={14}>
          <Col className="justify-end" xs={0} lg={24}>
            {/* <span className="region">Middle East</span> */}
          </Col>
          <Col xs={0} lg={24} className="content ">
            Latest Newsletter as of January 2023
          </Col>
          <Col xs={0} lg={24} className="date">
            9 January 2023
          </Col>
        </Col>
      </Row>
      <Row className="container main-container-newsletter-title">
        <Col xs={24} lg={0}>
          <Image className="w-100 h-100" src={cover}></Image>
        </Col>
        <Col xs={24} lg={0}>
          <Col xs={24} lg={0} className="content">
            Title of the newsletter
          </Col>
          <Col
            xs={24}
            lg={0}
            className="mt-12 date-region-holder space-between"
          >
            <span className="date">9 January 2023</span>
            {/* <span className="region">Middle East</span> */}
          </Col>
        </Col>
      </Row>
    </div>
  );
}

export default NewsletterTitle;
