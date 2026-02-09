import React, { useEffect, useState } from "react";
import Header from "../../components/header/header";
import Dots from "../../Assest/home/dots.svg";
import Image from "next/image";
import { useRouter } from "next/router";
import image from "../../Assest/UpdatedDetail/range.svg";
import { Col, Divider, Dropdown, Input, message, Pagination, Row } from "antd";
import UpdateCard from "@/components/Card/UpdateCard";
import share from "@/Assest/detail/share.svg";
import landing from "@/Assest/home/landing.svg";
import fax from "@/Assest/detail/fax.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import Footer from "@/components/Footer";
import API from "@/api/API";
import StayUpdated from "../../components/StayUpdate/index";
import copy from "@/Assest/detail/copy.svg";
import email from "@/Assest/detail/emailDropdown.svg";
import TinyCard from "@/components/Card/TinyCard";
function Practical() {
  const router = useRouter();
  const slug = router.asPath.split("/practical")[1];
  useEffect(() => {
    practicalDetails();
    practicalRecentList();
  }, []);
  const [response, setresponse] = useState([]);
  const [topReads, setTopReads] = useState([]);

  const practicalDetails = async () => {
    try {
      const res = await API.practicalDetails(slug);
      setresponse(res?.data);
    } catch (err) {
      message.warn("something went wrong");
    }
  };

  const practicalRecentList = async () => {
    try {
      const res = await API.practicalRecentList();
      setTopReads(res?.data?.result);
    } catch (err) {
      message.warn("something went wrong ");
    }
  };
  const style = {
    fontFamily: "Helvetica Neue",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "12px",
    lineHeight: "15px",
    color: "#0E0D5C",
  };
  const items = [
    {
      label: (
        <span
          style={style}
          onClick={() => navigator.clipboard.writeText(response[0]?.slug)}
        >
          <Image src={copy} className="m-10" />
          <span>Copy Link</span>
        </span>
      ),
      key: "0",
    },
    {
      label: (
        <a
          href="mailto:email@example.com"
          target="_blank"
          rel="noreferrer"
          style={style}
        >
          <Image src={email} className="m-10" />
          <span>Send Mail</span>
        </a>
      ),
      key: "1",
    },
    {
      label: (
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.linkedin.com/sharing/share-offsite/?url=http://www.wikipedia.org/"
          style={style}
        >
          <Image src={linkdin} className="m-10" />
          Share on Linkedin
        </a>
      ),
      key: "3",
    },
  ];

  return (
    <div className="practical-detail-main-container">
      <Header />
      <Row className="container dot">
        <Col lg={24}>
          <Row>
            <Image src={Dots} />
          </Row>
          <Row className=" mt-12 space-between">
            <span className="main-heading">PRACTICALS</span>
            <span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=http://${"www.wikipedia.org"}/`}
                target="_blank"
                rel="noreferrer"
              >
                <Image className="share-images" src={linkdin} />
              </a>
              <a className="m-10">
                <Dropdown trigger={["click"]} menu={{ items }}>
                  <Image src={share} />
                </Dropdown>
              </a>
              <a href="">
                <Image
                  className="share-images"
                  onClick={() => window.print()}
                  src={fax}
                />
              </a>
            </span>
          </Row>
          <Row className="heading">{response[0]?.title}</Row>
          <Row className="space-between">
            {response[0]?.region ? (
              <span className="region">{response[0]?.region}</span>
            ) : (
              ""
            )}
            <span className="date">{`${response[0]?.created.slice(0, 10)} | ${
              response[0]?.time_to_read
            } min read`}</span>
          </Row>
          <Row>
            <Image className="w-100 h-100 mt-20" src={landing} />
          </Row>
          <Row
            dangerouslySetInnerHTML={{ __html: `${response[0]?.content}` }}
            className="mt-20"
          ></Row>
          <Row className="divider center">
            <Divider />
          </Row>
        </Col>
      </Row>
      <Col lg={24} className="container">
        <Row>
          <Image src={Dots} />
        </Row>
        <Row className=" mt-12 space-between">
          <span className="main-heading">TOP READS</span>
        </Row>
        <Row gutter={[0, 20]} className="space-between">
          {topReads?.map((item, index) => (
            <Col xs={24} lg={11} key={index}>
              <TinyCard
                iteration={index}
                color={"white"}
                read_more
                data={item}
              />
            </Col>
          ))}
        </Row>
      </Col>
      <Row className="center pagination">
        {" "}
        <Pagination size="small" total={50} />
      </Row>
      <StayUpdated />
      <Footer />
    </div>
  );
}

export default Practical;
