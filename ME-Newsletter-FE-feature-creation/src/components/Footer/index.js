import { Col, Row } from "antd";
import Image from "next/image";
import React, { useState } from "react";
import Logo from "../../Assest/Footer/logo.svg";
import Twitter from "../../Assest/Footer/twitter.svg";
import Facebook from "../../Assest/Footer/facebook.svg";
import Linkdin from "../../Assest/Footer/linkdin.svg";
import { Router, useRouter } from "next/router";

function Footer() {
  const router = useRouter();
  const [active, setactive] = useState(1);
  return (
    <div className="footer-main-container container">
      <Row className="primary-row">
        <Col xs={24} lg={6}>
          <Image className="logo-img" alt="logo" src={Logo}></Image>
        </Col>
        <Col xs={24} lg={8} className="footer-content msm-20">
          5 Link Road, Jangpura Extension, New Delhi - 110 014, Tel: +91 (11)
          4129 3800
        </Col>
        <Col xs={24} lg={10} className=" msm-20">
          <Row className="justify-end">
            <Col xs={24} lg={5} className="center msm-20">
              <a
                onClick={() => (setactive(1), router.push("/"))}
                className={`link  ${active == 1 ? "activeBtn" : "link"}`}
              >
                Home
              </a>
            </Col>
            <Col xs={24} lg={6} className="center msm-20">
              <a
                onClick={() => (setactive(2), router.push("/termsOfUse"))}
                className={`link ${active == 2 ? "activeBtn" : "link"}`}
              >
                Terms of Use
              </a>
            </Col>
            <Col xs={24} lg={6} className="center msm-20">
              <a
                onClick={() => (setactive(3), router.push("/privacy"))}
                className={`link ${active == 3 ? "activeBtn" : "link"}`}
              >
                Privacy Policy
              </a>
            </Col>
            <Col xs={24} lg={6} className="center msm-20">
              <a
                onClick={() => (setactive(4), router.push("/Cookie"))}
                className={`link ${active == 4 ? "activeBtn" : "link"}`}
              >
                Cookie Policy
              </a>
            </Col>
          </Row>
          <Row className="justify-end mt-20 center">
            <Col xs={12} lg={10} className="justify-end msm-20">
              <a className="link-visit">
                {" "}
                <span
                  href=""
                  onClick={() => window.open("https://www.lakshmisri.com")}
                >
                  VISIT US
                </span>
                | FOLLOW US
              </a>
            </Col>
            <Col xs={12} lg={8} className="center msm-20">
              <a className="link">
                <Image src={Linkdin} /> Linkdin
              </a>
            </Col>
          </Row>
        </Col>
        <Row className="link-end">
          © 1985-2023, Lakshmikumaran & Sridharan, All Rights Reserved.
        </Row>
        <Row className="link-end">
          <Col xs={24} className="link-end mt-20">
            DISCLAIMER
          </Col>
          <Col>
            {" "}
            L&S Corporate Amicus is meant for informational purpose only and
            does not purport to be advice or opinion, legal or otherwise,
            whatsoever. Lakshmikumaran & Sridharan does not intend to advertise
            its services through this newsletter. Lakshmikumaran & Sridharan or
            its associates are not responsible for any error or omission in this
            newsletter or for any action taken based on its contents. You are
            receiving this newsletter based on your request. If you do not wish
            to receive this, please click on unsubscribe button at the end or
            send a mail to km@lakshmisri.com © 2023 Lakshmikumaran & Sridharan,
            India. All rights reserved.
          </Col>
        </Row>
      </Row>
    </div>
  );
}

export default Footer;
