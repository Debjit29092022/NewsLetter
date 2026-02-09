import NewsletterTitle from "@/components/NewsLetterTitle";
import React, { useEffect, useState } from "react";
import Header from "@/components/header/header";
import Footer from "@/components/Footer";
import StayUpdate from "@/components/StayUpdate/index";
import NewsletterUpdates from "@/components/NewsletterUpdate/index";
import AroundTheWorld from "@/components/aroundTheWorldCard";
import Practicals from "@/components/NewsLetterPracticals/index";
import PreviousNewsletter from "@/components/PreviousNewsLetter";
import { Col, Row } from "antd";
import OurTeam from "@/components/OurTeam";
import API from "@/api/API";
import { useRouter } from "next/router";
function NewsLetterDetail() {
  const router = useRouter();
  const slug = router.asPath.split("/legal-newsletters/")[1];
  const [response, setresponse] = useState([]);
  useEffect(() => {
    newsLetterDetails(slug);
  }, []);

  const newsLetterDetails = async () => {
    const res = await API.newsLetterDetails(slug);
    setresponse(res?.data?.result);
    console.log(
      res?.data?.result[0]?.around_the_world,
      "around the world data "
    );
  };
  return (
    <div>
      <Header />
      <NewsletterTitle />
      <Row
        className="container around-practical-container space-between"
        gutter={[0, 20]}
      >
        <Row gutter={[0, 20]}>
          <NewsletterUpdates data={response} />
        </Row>
        <Col xs={24} lg={14}>
          <AroundTheWorld data={response[0]?.around_the_world} />
        </Col>
        <Col lg={8}>
          <Col xs={24}>
            <Practicals data={response} />
          </Col>
          <Col
            xs={24}
            className="center show-more mt-20"
            onClick={() => router.push("/practical")}
          >
            <a className="read-more">SHOW MORE</a>
          </Col>
        </Col>
      </Row>
      <OurTeam />
      {/* <Col xs={24} className="previous-news-letter-holder">
        <PreviousNewsletter />
      </Col> */}
      <StayUpdate />
      <Footer />
    </div>
  );
}

export default NewsLetterDetail;
