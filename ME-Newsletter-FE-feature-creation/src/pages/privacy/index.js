import Footer from "@/components/Footer";
import React from "react";
import Header from "../../components/header/header";
import StayUpdated from "../../components/StayUpdate/index";
import Dots from "../../Assest/home/dots.svg";
import Image from "next/image";
import { Col, Row } from "antd";

function Privacy() {
  return (
    <>
      <Header />
      <div className="terms-main-container container">
        <Row className="main-row">
          <Col xs={24}>
            <Image src={Dots} />
          </Col>
          <Col xs={24} className="heading-container">
            <span className="heading">PRIVACY POLICY </span>
          </Col>
          <Col xs={24} className="content">
            All the data including the name, email ids and telephone numbers or
            even (collectively referred to as the ‘Personal Data’), which has
            either been collected by L&S during the course of creation of an
            attorney client relationship, or voluntarily submitted by a user on
            this website, will be kept confidential and protected by using
            reasonable technical and organisational measures. The Personal Data
            shall however be processed and be solely utilised for the purpose of
            sending the L&S newsletters on a monthly basis, or for sharing any
            legal updates and knowledge-based resources and information from
            time to time (collectively referred to as the ‘Legal Information’).
            The Personal Data shall not be shared by L&S with any third person
            without the consent of the concerned person. However, for the
            purpose of enabling the dissemination of the Legal Information, the
            Personal Data shall be shared by L&S with third parties including
            our related parties (‘Authorised Third Parties’), who provides L&S
            with the required technical facility. The recipients of the Legal
            Information may at any time opt out and request L&S for the deletion
            or restricted use of their Personal Data from the L&S database by
            clicking on the ‘unsubscribe’ button (‘Withdrawing Recipient’)
            present in the subscription page. Upon the receipt of such request,
            L&S shall with immediate effect delete the Personal Data of the
            Withdrawing Recipient from its database, after which, the
            Withdrawing Recipient shall stop receiving the Legal Information.
            L&S shall in such a case also contractually ensure that the
            Authorised Third Parties follow suit and delete the Personal Data of
            the Withdrawing Recipient from its own database. It is hereby
            clarified that L&S and its Authorised Third Parties shall continue
            to retain the Personal Data of the recipients of the Legal
            Information, until a request for withdrawal is specifically received
            by L&S.
          </Col>
        </Row>
      </div>
      <StayUpdated />
      <Footer />
    </>
  );
}

export default Privacy;
