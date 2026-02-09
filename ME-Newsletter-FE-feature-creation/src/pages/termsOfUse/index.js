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
            <span className="heading">TERMS OF USE </span>
          </Col>
          <Col className="content" xs={24}>
            The following terms shall govern the use of this website:{" "}
          </Col>
          <Col className="small-heading" xs={24}>
            General
          </Col>
          <Col xs={24} className="content">
            This website is owned by Lakshmikumaran & Sridharan (L&S) and is for
            information purpose only. By accessing any content in this website,
            the user acknowledges that the information provided (a) does not
            amount to advertising or solicitation and (b) is meant only for
            his/her understanding about the activities of Lakshmikumaran &
            Sridharan. All content provided in this website have been checked
            for accuracy. However, Lakshmikumaran & Sridharan does not accept
            any responsibility for any action taken based on the content in this
            website. Further, views/opinions/articles/information/discussion and
            other such content provided in the website, whether by
            Lakshmikumaran & Sridharan or third parties, do not constitute legal
            advice or opinion. The views expressed in the articles, Top
            Discussions, Featured Articles and other such content in this
            website represent the personal views of the author(s) and do not, in
            any manner, constitute the views of the firm Lakshmikumaran &
            Sridharan. Any dispute arising out of or related to information
            contained in this website shall be subject to the jurisdiction of
            Delhi Courts only.
          </Col>
          <Col className="small-heading" xs={24}>
            Copyright
          </Col>
          <Col xs={24} className="content">
            The copyright in the content in this website is owned by
            Lakshmikumaran & Sridharan. Copyright in respect of resources like
            articles is owned by Lakshmikumaran & Sridharan, unless otherwise
            expressly stated. Copying, reproducing, scanning, storing,
            distributing or transmitting in any form or by any means including
            electronic is prohibited unless permitted by Lakshmikumaran &
            Sridharan in writing.
          </Col>
          <Col xs={24} className="small-heading">
            Links
          </Col>
          <Col xs={24} className="content">
            Electronic links to this website are prohibited without the express
            consent of Lakshmikumaran & Sridharan. Links to third party
            resources or websites are provided only for information purpose and
            do not in any manner constitute endorsement or expression of any
            association with such third parties. Any mention of Lakshmikumaran
            and Sridharan (L&S) by such third party resources or websites shall
            not be construed as an endorsement of any activity or views or
            opinions or any content of such parties by Lakshmikumaran and
            Sridharan(L&S). Lakshmikumaran & Sridharan shall not be held
            responsible for non-functioning of any link in this website due to
            any reason whatsoever. Lakshmikumaran & Sridharan (L&S) is not
            liable for any commission or omission attributable to use of
            /reliance on content in any other website of first party for which
            links are provided in this website.
          </Col>
        </Row>
      </div>
      <StayUpdated />
      <Footer />
    </>
  );
}

export default Terms;
