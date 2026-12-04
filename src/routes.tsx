import React from "react";
import {
  Link,
  useOutletContext,
} from "react-router-dom";

import type { RouteRecord } from "vite-react-ssg";

import App from "./App";

import Home from "./components/Home";
import About from "./components/AboutSection";
import { BuccalFatPage } from "./components/BuccalFatPage";
import BrowLift from "./components/BrowLift";
import VaricoseVeinsSurgery from "./components/VaricoseVeinsSurgery";
import FullContactPage from "./components/FullContactPage";
import Rhinoplasty from "./components/rhinoplaasty";
import DimpleCreation from "./components/DimpleCreation";
import Liposuction from "./components/Liposuction";
import TummyTruck from "./components/TummyTruck";
import Gynecomastia from "./components/Gynecomastia";
import ButtockLift from "./components/ButtockLift";
import ThighLift from "./components/ThighLift";
import ArmLift from "./components/ArmLift";
import BreastLift from "./components/BreastLift";
import BreastAugmentation from "./components/BreastAugmentation";
import BreastReduction from "./components/BreastReduction";
import PhotoGallery from "./components/PhotoGallery";
import VideoGallery from "./components/VideoGallery";
import Certification from "./components/Certification";
import PressAcknowledgement from "./components/PressAcknowledgement";
import Blog from "./components/Blog";
import BlogDetail from "./components/BlogDetail";

import { blogPosts } from "./data/blogData";
import Mommymakeover from "./components/mommymakeover";
import HandSurgery from "./components/HandSurgery";
import ScarRevision from "./components/ScarRevision";
import BurnSurgery from "./components/BurnSurgery";
import EyelidSurgery from "./components/EyelidSurgery";
import BreastReconstruction from "./components/BreastReconstruction";
import AxillaryBreastRemoval from "./components/AxillaryBreastRemoval";
import PlasticSurgeonDhule from "./components/PlasticSurgeonDhule";
import PlasticSurgeonAhilyanagar from "./components/PlasticSurgeonAhilyanagar";


type AppointmentContext = {
  onOpenAppointment: () => void;
};

type AppointmentPageProps = {
  onOpenAppointment: () => void;
};

function withAppointment(
  Page: React.ComponentType<AppointmentPageProps>
) {
  return function AppointmentRoute() {
    const { onOpenAppointment } =
      useOutletContext<AppointmentContext>();

    return <Page onOpenAppointment={onOpenAppointment} />;
  };
}

const HomeRoute = withAppointment(Home);
const BuccalFatRoute = withAppointment(BuccalFatPage);
const BrowLiftRoute = withAppointment(BrowLift);
const VaricoseVeinsRoute = withAppointment(VaricoseVeinsSurgery);
const ContactRoute = withAppointment(FullContactPage);
const RhinoplastyRoute = withAppointment(Rhinoplasty);
const DimpleCreationRoute = withAppointment(DimpleCreation);
const LiposuctionRoute = withAppointment(Liposuction);
const TummyTruckRoute = withAppointment(TummyTruck);
const GynecomastiaRoute = withAppointment(Gynecomastia);
const ButtockLiftRoute = withAppointment(ButtockLift);
const ThighLiftRoute = withAppointment(ThighLift);
const ArmLiftRoute = withAppointment(ArmLift);
const BreastLiftRoute = withAppointment(BreastLift);
const BreastAugmentationRoute = withAppointment(BreastAugmentation);
const BreastReductionRoute = withAppointment(BreastReduction);

function AboutRoute() {
  const { onOpenAppointment } =
    useOutletContext<AppointmentContext>();

  return (
    <About
      onOpenAppointment={onOpenAppointment}
      setActivePage={() => {}}
    />
  );
}

function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-[#456D30]">
        404
      </h1>

      <p className="mt-3 text-gray-600">
        Page not found
      </p>

      <Link
        to="/"
        className="mt-5 underline"
      >
        Back to Home
      </Link>
    </main>
  );
}

const routes: RouteRecord[] = [
  {
    path: "/",
    element: <App />,

    children: [
      // =========================
      // HOME
      // =========================
      {
        index: true,
        element: <HomeRoute />,
      },

      // =========================
      // ABOUT
      // =========================
      {
        path: "about",
        element: <AboutRoute />,
      },

      // =========================
      // TREATMENTS
      // =========================
      {
        path: "buccal-fat-pad-reduction-2",
        element: <BuccalFatRoute />,
      },

      {
        path: "brow-lift-surgery",
        element: <BrowLiftRoute />,
      },

      {
        path: "dimple-creation",
        element: <DimpleCreationRoute />,
      },

      {
        path: "rhinoplasty-surgery-in-nashik",
        element: <RhinoplastyRoute />,
      },

      {
        path: "liposuction-surgery-in-nashik",
        element: <LiposuctionRoute />,
      },

      {
        path: "gynecomastia-surgery-in-nashik",
        element: <GynecomastiaRoute />,
      },

      {
        path: "tummy-tuck-surgery-in-nashik",
        element: <TummyTruckRoute />,
      },

      {
        path: "buttock-lift-surgery",
        element: <ButtockLiftRoute />,
      },

      {
        path: "thigh-lift-surgery-nashik",
        element: <ThighLiftRoute />,
      },

      {
        path: "arm-lift-surgery",
        element: <ArmLiftRoute />,
      },

      {
        path: "breast-lift-surgery",
        element: <BreastLiftRoute />,
      },

      {
        path: "breast-augmentation-surgery",
        element: <BreastAugmentationRoute />,
      },

      {
        path: "breast-reduction-surgery-2",
        element: <BreastReductionRoute />,
      },

      {
        path: "varicose-veins-surgery-in-nashik",
        element: <VaricoseVeinsRoute />,
      },
      {
        path: "mommy-makeover-in-nashik",
        element: <Mommymakeover/>,
      },
      {
        path: "hand-surgery-in-nashik",
        element: <HandSurgery/>,
      },
      {
        path: "scar-revision-in-nashik",
        element: <ScarRevision/>,
      },
      {
        path: "burn-surgery-in-nashik",
        element: <BurnSurgery/>,
      },
      {
        path: "eyelid-surgery-blepharoplasty-in-nashik",
        element: <EyelidSurgery/>,
      },
      {
        path: "breast-reconstruction-in-nashik",
        element: <BreastReconstruction/>,
      },
      {
        path: "axillary-breast-removal-in-nashik",
        element: <AxillaryBreastRemoval/>,
      },
       {
        path: "plastic-surgeon-in-dhule",
        element: <PlasticSurgeonDhule/>,
      },
      {
        path: "plastic-surgeon-in-ahilyanagar",
        element: <PlasticSurgeonAhilyanagar/>,
      },
      // =========================
      // GALLERY
      // =========================
      {
        path: "photo-gallery",
        element: <PhotoGallery />,
      },

      {
        path: "video-gallery",
        element: <VideoGallery />,
      },

      // =========================
      // PRESS / CERTIFICATION
      // =========================
      {
        path: "press-acknowledgement",
        element: <PressAcknowledgement />,
      },

      {
        path: "accreditation",
        element: <Certification />,
      },

      // =========================
      // BLOG LISTING
      // /blog/
      // =========================
      {
        path: "blogs",
        element: <Blog />,
      },

      // =========================
      // INDIVIDUAL BLOG POSTS
      // /blog/:slug
      //
      // Example:
      // /blog/rhinoplasty-nose-surgery
      //
      // getStaticPaths tells Vite React SSG
      // which blog URLs must be prerendered.
      // =========================
      {
        path: "/:slug",
        element: <BlogDetail />,

        getStaticPaths: () =>
          blogPosts.map(
            (post) => `/${post.slug}`
          ),
      },

      // =========================
      // CONTACT
      // =========================
      {
        path: "contact",
        element: <ContactRoute />,
      },

      // =========================
      // 404
      // =========================
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
];

export default routes;