import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import Header from "../components/header/header";
import Dots from "../Assest/home/dots.svg";
import Image from "next/image";
import Footer from "@/components/Footer";
import Practicals from "@/components/Practicals";
import OurTeam from "@/components/OurTeam";
import StayUpdate from "@/components/StayUpdate/index";
import AroundTheWorld from "@/components/aroundTheWorldCard";
import NewsLetterComponent from "@/components/NewsletterComponent";
import UpdateCard from "@/components/Card/UpdateCard";
import Disclaimer from "@/components/Disclaimer";
import API from "@/api/API";
import NewsletterTitle from "@/components/NewsLetterTitle";
import { useRouter } from "next/router";
function Home() {
  const router = useRouter();
  const [responseMiddleEast, setresponseMiddleEast] = useState([]);
  const [responseAroundTheWorld, setresponseAroundTheWorld] = useState([]);
  const [newsLetter, setNewsLetter] = useState([]);
  const [practical, setPractical] = useState([]);
  useEffect(() => {
    updateLists();
    practicalList();
    newsLetterListing();
  }, []);
  const updateLists = async () => {
    try {
      const res = await API.updateLists();
      setresponseMiddleEast(res?.data?.updates);
      setresponseAroundTheWorld(res?.data?.around_the_world);
      console.log(res, " update--------");
    } catch (err) {
      console.log(err);
    }
  };
  const practicalList = async () => {
    try {
      const res = await API.practicalList();
      setPractical(res?.data?.result);
    } catch (err) {
      console.log(err);
    }
  };
  const newsLetterListing = async () => {
    try {
      const res = await API.newsLetterListing();
      setNewsLetter(res?.data?.result);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="home-landing-newsletter">
      <Header />
      <NewsletterTitle />
      <Row gutter={[0, 20]} className="container space-between mt-40">
        <Col xs={24} lg={12}>
          <Col xs={24} className="image-dots ">
            <Image src={Dots}></Image>
          </Col>
          <Col xs={24} className="heading-updates">
            UPDATES
          </Col>
          <Row gutter={[0, 20]} className="mt-40">
            {responseMiddleEast?.map(
              (item, index) =>
                index < 4 && (
                  <Col key={index} className="update-card">
                    <UpdateCard
                      share={false}
                      iteration={index}
                      key={index}
                      data={item}
                    />
                  </Col>
                )
            )}
          </Row>
          <Col xs={24} className="center mt-20">
            <a
              onClick={() => router.push("/legal-updates")}
              className="read-more"
            >
              SHOW MORE
            </a>
          </Col>
        </Col>
        <Col xs={24} lg={11}>
          <AroundTheWorld data={responseAroundTheWorld} />
        </Col>
      </Row>
      <Practicals data={practical} />
      <div
        style={{
          backgroundColor: "rgba(176, 174, 172, 0.15)",
        }}
        className="latest-newsLetter-holder"
      >
        <NewsLetterComponent data={newsLetter} />
      </div>
      <OurTeam />
      <StayUpdate />
      <Footer />
      <Disclaimer />
    </div>
  );
}

export default Home;
