import { ArrowLeftOutlined, LikeOutlined } from "@ant-design/icons";
import { Col, Divider, Row } from "antd";
import React from "react";
import Header from "../header/header";
import Dp from "../../Assest/detail/dp.svg";
import SmallCard from "@/components/Card/SmallCard";
import BigCard from "@/components/Card/BigCard";
import Image from "next/image";
import linkdin from "../../Assest/detail/linkdin.svg";
import fb from "../../Assest/detail/fb.svg";
import twitter from "../../Assest/detail/twitter.svg";
import copy from "../../Assest/detail/copy.svg";
import fax from "../../Assest/detail/fax.svg";
import cover from "../../Assest/Card/card.svg";
import StayUpdate from "@/components/StayUpdate";
// import { useRouter } from "next/router";
function slug() {
  // const router = useRouter();
  return (
    <div className="detail-page-main-container">
      <Header />
      <Row className="container">
        {/* <Col lg={24} className="back-btn-holder"> */}
        {/* <ArrowLeftOutlined />{" "} */}
        {/* <span onClick={() => router.back()} className="back-btn"> */}
        {/* Back */}
        {/* </span> */}
        {/* </Col> */}
        <Col lg={24} className="desc-row-holder">
          <Row className="desc-row" gutter={10}>
            <Col lg={12}>
              <Col lg={24}>
                <Row>
                  <Col lg={12}>
                    <Row gutter={10}>
                      <Col>
                        <Image className="w-100 h-100" src={Dp}></Image>
                      </Col>
                      <Col className="name-holder">
                        <Row className="name">Manuel Matsumoto</Row>
                        <Row className="date">2023 Jan 24 | 8 min read</Row>
                      </Col>
                    </Row>
                  </Col>
                  <Col lg={12} className="social-icon">
                    <Row gutter={10}>
                      <Col className="likedIcon">
                        <LikeOutlined />
                        12.5K
                      </Col>
                      <Col>
                        <Image src={linkdin} />
                      </Col>
                      <Col>
                        <Image src={fb} />
                      </Col>
                      <Col>
                        <Image src={twitter} />
                      </Col>
                      <Col>
                        <Image src={copy} />
                      </Col>
                      <Col>
                        <Image onClick={() => window.print()} src={fax} />
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </Col>
              <Col lg={24}>
                UAE’s new corporate tax announced in January 2021, will continue
                to stay at 9% for the near future.
              </Col>
              <Col lg={24} className="space-between mt-20">
                <span className="region">UAE</span>
                <span>| 2023 Jan 24 | 8 min read</span>
              </Col>
              <Col lg={24}>
                <Image className="w-100 h-100 mt-12" src={cover}></Image>
              </Col>
              <Col lg={24} className="mt-20">
                The world is constantly evolving, and it can be difficult to
                keep up with the latest news and events affecting our global
                community. From the ongoing COVID-19 pandemic to social and
                political changes, there is a lot happening in the world that
                can impact our daily lives. By subscribing to our newsletter,
                you can stay informed and up-to-date on the latest developments
                affecting our world. Our newsletter provides you with a reliable
                source of information and insights, covering topics such as
                health and wellness, science and technology, politics, and more.
                Whether you are looking to stay informed on current events or
                deepen your understanding of the world, our newsletter is the
                perfect resource for you. So, why wait? Subscribe today and
                start staying ahead of the curve.The world is constantly
                evolving, and it can be difficult to keep up with the latest
                news and events affecting our global community. The world is
                constantly evolving, and it can be difficult to keep up with the
                latest news and events affecting our global community. From the
                ongoing COVID-19 pandemic to social and political changes, there
                is a lot happening in the world that can impact our daily lives.
                By subscribing to our newsletter, you can stay informed and
                up-to-date on the latest developments affecting our world. Our
                newsletter provides you with a reliable source of information
                and insights, covering topics such as health and wellness,
                science and technology, politics, and more. Whether you are
                looking to stay informed on current events or deepen your
                understanding of the world, our newsletter is the perfect
                resource for you. So, why wait? Subscribe today and start
                staying ahead of the curve.
              </Col>
              <Col lg={24}>
                <Image className="w-100 h-100 mt-20" src={cover}></Image>
              </Col>
              <Col lg={24} className="mt-20">
                The world is constantly evolving, and it can be difficult to
                keep up with the latest news and events affecting our global
                community. From the ongoing COVID-19 pandemic to social and
                political changes, there is a lot happening in the world that
                can impact our daily lives. By subscribing to our newsletter,
                you can stay informed and up-to-date on the latest developments
                affecting our world. Our newsletter provides you with a reliable
                source of information and insights, covering topics such as
                health and wellness, science and technology, politics, and more.
                Whether you are looking to stay informed on current events or
                deepen your understanding of the world, our newsletter is the
                perfect resource for you. So, why wait? Subscribe today and
                start staying ahead of the curve.
              </Col>
              <Divider />
            </Col>
            <Col lg={12}>
              <Col lg={24} className="latest-updates">
                LATEST UPDATES
              </Col>
              <Col lg={24}>
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="latest-articles">
                LATEST ARTICLES
              </Col>
              <Col lg={24}>
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
              <Col lg={24} className="mt-20">
                <SmallCard />
              </Col>
            </Col>
          </Row>
        </Col>
      </Row>
      <StayUpdate />
    </div>
  );
}

export default slug;
