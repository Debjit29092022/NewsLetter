import Footer from "@/components/Footer";
import React from "react";
import Header from "../../components/header/header";
import StayUpdated from "../../components/StayUpdate/index";
import Dots from "../../Assest/home/dots.svg";
import Image from "next/image";
import { Col, Row } from "antd";

function Terms() {
  return (
    <>
      <Header />
      <div className="terms-main-container container">
        <Row className="main-row">
          <Col xs={24}>
            <Image src={Dots} />
          </Col>
          <Col xs={24} className="heading-container">
            <span className="heading">COOKIE POLICY </span>
          </Col>
          <Col className="small-heading" xs={24}>
            Purpose and use of cookies
          </Col>
          <Col xs={24} className="content">
            Our website sets cookies and similar tools solely in order to enable
            or enhance your experience on the website. This policy explains how
            we use our cookies.
          </Col>
          <Col className="small-heading" xs={24}>
            What are cookies?
          </Col>
          <Col xs={24} className="content">
            The cookies serve many functions. For instance, they help us to
            recall your preferences while you visit our site. The cookies also
            enable us to develop our website to reflect the interests of our
            users by, among other things, analysing who has seen which pages,
            how frequently particular pages are visited and determining the most
            popular areas of our website. However, please note that most of
            these cookies will not collect information that identifies you, and
            instead will collect more general information like a general
            location of the user.
          </Col>
          <Col xs={24} className="small-heading">
            Does anyone else use the cookies on this website?
          </Col>
          <Col xs={24} className="content">
            We use or allow third parties to serve cookies that fall into the
            two categories above. For example, like many companies, we use
            Google Analytics to help us monitor our website traffic. We may also
            use third party cookies to help us with market research, improving
            site functionality and monitoring compliance with our terms and
            conditions and copyright policy.
          </Col>
          <Col xs={24} className="small-heading">
            What do you do if you do not want cookies to be set on your
            computer?
          </Col>
          <Col xs={24} className="content">
            You can easily disable our cookies or block some or all cookies, or
            even delete cookies which have already been set by altering your
            browser privacy settings.
          </Col>
        </Row>
      </div>
      <StayUpdated />
      <Footer />
    </>
  );
}

export default Terms;
