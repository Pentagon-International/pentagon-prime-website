"use client";

import { Container, Text, Title } from "@mantine/core";
import { client } from "@/lib/api/contentful";
import MilestoneTimeline from "./MilestoneTimeLine";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { COLORS } from "@/app/utils/COLORS";
import { TYPOGRAPHY } from "@/app/utils/TYPOGRAPHY";
import { highlightText } from "@/app/utils/highlightText";

const Milestone = () => {
  const [milestoneData, setMilestoneData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await client.getEntries({
          content_type: "milestone",
          order: "fields.year",
        });
        setMilestoneData(res.items);
      } catch (error) {
        console.error("Error fetching milestone:", error);
      }
    };
    fetchData();
  }, []);

  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Container fluid px={"4%"} bg={COLORS.backgroundColor}>
      <Title
        tt={"uppercase"}
        fw={800}
        lh={"lgx2"}
        size={isMobile ? TYPOGRAPHY.h2.mobile : TYPOGRAPHY.h2.desktop}
      >
        {highlightText("#Our story # | Leadership & Milestones")}
      </Title>
      {/* <Text c={COLORS.textColor} size="base" lh="sm" maw={ isMobile ? '100%' : '80%'} mt={14}> */}
      <Text size="md" mt={20} c="rgb(0, 33, 95)" fw={800}>
        Founded in 2007
      </Text>
      <Text
        size="base"
        c={COLORS.textColor}
        mt={10}
        ta="justify"
        lh="sm"
        w={!isMobile ? "100%" : "90%"}
        style={{
          textIndent: "5rem",
          textAlign: "justify",
          whiteSpace: "pre-line",
        }}
      >
        Pentagon Group has evolved into a diversified logistics and freight
        forwarding organization with operations across Asia, Africa, and the
        USA.
      </Text>
      <Text
        size="base"
        c={COLORS.textColor}
        mt={10}
        ta="justify"
        lh="sm"
        w={!isMobile ? "100%" : "90%"}
        style={{
          textIndent: "5rem",
          textAlign: "justify",
          whiteSpace: "pre-line",
        }}
      >
        Over the years, we have expanded our capabilities to include
        international air and ocean freight, consolidation services through our
        own LCL console boxes, NVOCC operations with dry and reefer container
        fleets, licensed customs brokerage, project cargo management,
        warehousing, and technology-enabled logistics solutions.
      </Text>
      <Text
        size="base"
        c={COLORS.textColor}
        mt={10}
        ta="justify"
        lh="sm"
        mb={isMobile && 50}
        w={!isMobile ? "100%" : "90%"}
        style={{
          textIndent: "5rem",
          textAlign: "justify",
          whiteSpace: "pre-line",
        }}
      >
        Today, Pentagon Group serves as a trusted logistics partner, delivering
        integrated supply chain solutions backed by industry expertise, a global
        network, and a commitment to operational excellence.
      </Text>
      <MilestoneTimeline milestones={milestoneData} />
    </Container>
  );
};

export default Milestone;
