import API from "@/api/API";
import { Col, Pagination, Row } from "antd";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Dots from "../../Assest/home/dots.svg";
import UpdateCard from "../Card/UpdateCard";
function PreviousUpdates({ heading, region }) {
  const [response, setresponse] = useState();
  useEffect(() => {
    prevList(region, 1);
  }, []);

  const prevList = async (region, page) => {
    try {
      const res = await API.prevList(region, page);
      setresponse(res?.data?.previous_updates);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="previous-updates-main-container">
      {response?.length != 0 && (
        <Row className="previous-updates-main-row">
          <Col xs={24} className="image-dots ">
            <Image src={Dots}></Image>
          </Col>
          <Col xs={24} className="heading-updates">
            {heading}
          </Col>
          <Row className="card-holder mt-40">
            {response?.map((item, index) => (
              <Col xs={24} lg={12} key={index}>
                <UpdateCard data={item} />
              </Col>
            ))}
          </Row>

          <Col xs={24} className="center pagination">
            <Pagination size="small" total={50} />
          </Col>
        </Row>
      )}
    </div>
  );
}

export default PreviousUpdates;
