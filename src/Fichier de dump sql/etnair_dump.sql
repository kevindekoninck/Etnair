--
-- PostgreSQL database dump
--

\restrict SfM9fApaZKL6EdazjAf0c3wv7q80tbrJdr9OzQsvN7ef42hr3oBDFq1fKE97x5M

-- Dumped from database version 18.1 (Debian 18.1-1.pgdg13+2)
-- Dumped by pg_dump version 18.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: prisma; Type: SCHEMA; Schema: -; Owner: harris
--

CREATE SCHEMA prisma;


ALTER SCHEMA prisma OWNER TO harris;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Annonces; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Annonces" (
    id integer NOT NULL,
    "Title" text NOT NULL,
    "Description" text NOT NULL,
    "Price" numeric(65,30) NOT NULL,
    "Tags" text[],
    "Equipments" text[],
    "Locations" text NOT NULL,
    "userId" integer NOT NULL,
    "categoryId" integer NOT NULL,
    "Statut" text DEFAULT 'En cours'::text NOT NULL,
    "Covers" text[],
    dates timestamp(3) without time zone[],
    "firstDate" timestamp(3) without time zone NOT NULL,
    "nbGuest" integer NOT NULL,
    "Motif" text DEFAULT 'Auncun'::text NOT NULL
);


ALTER TABLE prisma."Annonces" OWNER TO harris;

--
-- Name: Annonces_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Annonces_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Annonces_id_seq" OWNER TO harris;

--
-- Name: Annonces_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Annonces_id_seq" OWNED BY prisma."Annonces".id;


--
-- Name: Category; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Category" (
    id integer NOT NULL,
    name text NOT NULL,
    "descriptionCategory" text NOT NULL,
    "CategoryPictures" text NOT NULL
);


ALTER TABLE prisma."Category" OWNER TO harris;

--
-- Name: Category_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Category_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Category_id_seq" OWNER TO harris;

--
-- Name: Category_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Category_id_seq" OWNED BY prisma."Category".id;


--
-- Name: Company; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Company" (
    id integer NOT NULL,
    "CompanyName" text NOT NULL,
    "SiretNumber" text NOT NULL,
    "CompanyPhone" text NOT NULL,
    "CompanyEmail" text NOT NULL,
    "LeaderName" text NOT NULL,
    "userId" integer NOT NULL
);


ALTER TABLE prisma."Company" OWNER TO harris;

--
-- Name: Company_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Company_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Company_id_seq" OWNER TO harris;

--
-- Name: Company_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Company_id_seq" OWNED BY prisma."Company".id;


--
-- Name: Reservations; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Reservations" (
    id integer NOT NULL,
    "GuestNb" integer NOT NULL,
    "TotalCost" numeric(65,30) NOT NULL,
    "Status" text NOT NULL,
    "annoncesId" integer NOT NULL,
    "UserId" integer NOT NULL,
    "ReservationDates" timestamp(3) without time zone[]
);


ALTER TABLE prisma."Reservations" OWNER TO harris;

--
-- Name: Reservations_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Reservations_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Reservations_id_seq" OWNER TO harris;

--
-- Name: Reservations_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Reservations_id_seq" OWNED BY prisma."Reservations".id;


--
-- Name: Review; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Review" (
    id integer NOT NULL,
    "Rating" integer NOT NULL,
    "Comment" text NOT NULL,
    "CreatedAt" timestamp(3) without time zone NOT NULL,
    "reservationId" integer NOT NULL
);


ALTER TABLE prisma."Review" OWNER TO harris;

--
-- Name: Review_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Review_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Review_id_seq" OWNER TO harris;

--
-- Name: Review_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Review_id_seq" OWNED BY prisma."Review".id;


--
-- Name: Users; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma."Users" (
    id integer NOT NULL,
    login text NOT NULL,
    password text NOT NULL,
    lastname text NOT NULL,
    firstname text NOT NULL,
    email text NOT NULL,
    phone text,
    userpictures text DEFAULT 'https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png'::text,
    birthdate timestamp(3) without time zone,
    isadmin boolean DEFAULT false NOT NULL
);


ALTER TABLE prisma."Users" OWNER TO harris;

--
-- Name: Users_id_seq; Type: SEQUENCE; Schema: prisma; Owner: harris
--

CREATE SEQUENCE prisma."Users_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE prisma."Users_id_seq" OWNER TO harris;

--
-- Name: Users_id_seq; Type: SEQUENCE OWNED BY; Schema: prisma; Owner: harris
--

ALTER SEQUENCE prisma."Users_id_seq" OWNED BY prisma."Users".id;


--
-- Name: _prisma_migrations; Type: TABLE; Schema: prisma; Owner: harris
--

CREATE TABLE prisma._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE prisma._prisma_migrations OWNER TO harris;

--
-- Name: Annonces id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Annonces" ALTER COLUMN id SET DEFAULT nextval('prisma."Annonces_id_seq"'::regclass);


--
-- Name: Category id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Category" ALTER COLUMN id SET DEFAULT nextval('prisma."Category_id_seq"'::regclass);


--
-- Name: Company id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Company" ALTER COLUMN id SET DEFAULT nextval('prisma."Company_id_seq"'::regclass);


--
-- Name: Reservations id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Reservations" ALTER COLUMN id SET DEFAULT nextval('prisma."Reservations_id_seq"'::regclass);


--
-- Name: Review id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Review" ALTER COLUMN id SET DEFAULT nextval('prisma."Review_id_seq"'::regclass);


--
-- Name: Users id; Type: DEFAULT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Users" ALTER COLUMN id SET DEFAULT nextval('prisma."Users_id_seq"'::regclass);


--
-- Data for Name: Annonces; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Annonces" (id, "Title", "Description", "Price", "Tags", "Equipments", "Locations", "userId", "categoryId", "Statut", "Covers", dates, "firstDate", "nbGuest", "Motif") FROM stdin;
8	subiungo tumultus adstringo	Coma decretum ipsum cribro cursim tam ventus communis amicitia.	177.550000000000000000000000000000	{Luxurious,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Jeffreyworth	3	1	Validée	{https://picsum.photos/seed/2NQTEW/1441/3026,https://loremflickr.com/1523/3313?lock=1511900728541098}	{"2026-01-24 23:00:00","2026-01-14 23:00:00","2026-02-26 23:00:00","2026-01-02 23:00:00","2026-02-05 23:00:00"}	2026-01-24 23:00:00	2	Auncun
6	attero distinctio totam	Deinde avarus terreo.	235.950000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Nathanboro	3	1	Validée	{https://picsum.photos/seed/y6NaOF/2256/1369,https://picsum.photos/seed/jQa7WwJk/949/2661}	{}	2026-01-20 23:00:00	5	Auncun
12	test	test	111.000000000000000000000000000000	{gg}	{gg}	ETNA ivry	5	1	Validée	{https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767609870829-nature.jpg,https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767609870840-bgimage.avif,https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767609870841-bglandinpage.jpg}	{"2026-01-19 00:00:00","2026-01-22 00:00:00","2026-01-27 00:00:00","2026-01-28 00:00:00","2026-01-29 00:00:00","2026-02-10 00:00:00","2026-02-11 00:00:00"}	2026-01-19 00:00:00	77	Auncun
9	alter verbera ait	Pariatur cattus adduco trucido cohaero coepi vehemens vicinus molestiae.	113.850000000000000000000000000000	{Awesome,Voyage}	{WiFi,Cuisine,Climatisation}	Portland	3	1	Validée	{https://loremflickr.com/877/2693?lock=473727108347478,https://loremflickr.com/1051/1542?lock=4116089249474401}	{"2026-01-05 23:00:00","2026-02-22 23:00:00","2026-01-10 23:00:00"}	2026-01-18 23:00:00	3	Auncun
46	conduco casus bos	Decens curvo cuppedia ubi correptius blanditiis cilicium.	461.590000000000000000000000000000	{Gorgeous,Voyage}	{WiFi,Cuisine,Climatisation}	South Daisy	8	1	En cours	{https://picsum.photos/seed/Gpo3Qy/3739/46,https://loremflickr.com/1295/2918?lock=7505277795394003}	{"2026-03-01 23:00:00","2026-02-20 23:00:00","2026-02-08 23:00:00","2026-02-21 23:00:00","2026-01-19 23:00:00"}	2026-03-01 23:00:00	6	Auncun
47	articulus curia hic	Ait tui territo crudelis solio concedo adiuvo.	187.580000000000000000000000000000	{Handmade,Voyage}	{WiFi,Cuisine,Climatisation}	Olympia	8	1	En cours	{https://picsum.photos/seed/kI1w0/133/8,https://picsum.photos/seed/Wt6qdet/3434/3346}	{"2026-01-18 23:00:00","2026-02-14 23:00:00","2026-01-07 23:00:00","2026-01-09 23:00:00","2026-02-14 23:00:00"}	2026-01-18 23:00:00	1	Auncun
48	addo quisquam cariosus	Cerno voluptatibus virgo angulus aliquid theologus damno eum subvenio.	208.590000000000000000000000000000	{Elegant,Voyage}	{WiFi,Cuisine,Climatisation}	Bartellchester	8	1	En cours	{https://picsum.photos/seed/Kvsj4VrJTb/3253/1417,https://picsum.photos/seed/GBu1gK1/3622/3744}	{"2026-02-17 23:00:00","2026-02-14 23:00:00","2026-02-17 23:00:00","2026-01-16 23:00:00","2026-01-21 23:00:00"}	2026-02-17 23:00:00	6	Auncun
49	depulso aurum tum	Annus arcesso crepusculum bellum.	92.430000000000010000000000000000	{Elegant,Voyage}	{WiFi,Cuisine,Climatisation}	Palmabury	8	1	En cours	{https://loremflickr.com/203/3724?lock=669664066496514,https://picsum.photos/seed/tYrMBTT3/283/2457}	{"2026-01-10 23:00:00","2026-01-08 23:00:00","2026-02-15 23:00:00","2026-01-30 23:00:00","2026-02-22 23:00:00"}	2026-01-10 23:00:00	6	Auncun
50	valde culpa deficio	Cedo tabgo suffoco consuasor architecto utrum deputo sordeo crapula.	484.290000000000000000000000000000	{Handmade,Voyage}	{WiFi,Cuisine,Climatisation}	Lueworth	9	1	En cours	{https://loremflickr.com/601/2253?lock=8718805178548084,https://loremflickr.com/1944/2047?lock=3751648645133108}	{"2026-02-20 23:00:00","2026-02-16 23:00:00","2026-02-15 23:00:00","2026-03-05 23:00:00","2026-01-13 23:00:00"}	2026-02-20 23:00:00	1	Auncun
51	capillus vesco pariatur	Calamitas amor bos ciminatio ars surgo tamquam strues thesis ea.	83.690000000000000000000000000000	{Fantastic,Voyage}	{WiFi,Cuisine,Climatisation}	Macychester	9	1	En cours	{https://loremflickr.com/2215/2229?lock=4183099219151989,https://loremflickr.com/2482/3440?lock=6294539328198538}	{"2026-01-27 23:00:00","2026-02-09 23:00:00","2026-02-11 23:00:00","2026-02-10 23:00:00","2026-02-14 23:00:00"}	2026-01-27 23:00:00	3	Auncun
52	possimus defungo contego	Nihil terebro abutor agnitio adflicto eum degusto candidus vomito considero.	432.390000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Albuquerque	9	1	En cours	{https://picsum.photos/seed/jxUun3jM/871/3302,https://loremflickr.com/1637/1805?lock=4382892975136611}	{"2026-01-07 23:00:00","2026-01-18 23:00:00","2026-01-30 23:00:00","2026-01-21 23:00:00","2026-01-23 23:00:00"}	2026-01-07 23:00:00	5	Auncun
14	Test	fff	66666.000000000000000000000000000000	{f}	{ff}	fff	1	1	Validée	{https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767620754780-bglandinpage.jpg}	{"2026-01-14 00:00:00","2026-01-20 00:00:00","2026-01-22 00:00:00","2026-01-26 00:00:00","2026-01-30 00:00:00"}	2026-01-14 00:00:00	76	Auncun
54	confugo conduco admoneo	Culpa demergo caelestis verumtamen ciminatio ubi.	481.290000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Oak Lawn	9	1	En cours	{https://loremflickr.com/1599/2677?lock=6805133909963972,https://loremflickr.com/666/1273?lock=23099458270226}	{"2026-01-12 23:00:00","2026-02-01 23:00:00","2026-01-28 23:00:00","2026-02-08 23:00:00","2026-03-07 23:00:00"}	2026-01-12 23:00:00	6	Auncun
55	cinis supplanto eligendi	Assumenda mollitia decretum via bibo cruentus cultura tribuo atqui adsidue.	313.390000000000000000000000000000	{Ergonomic,Voyage}	{WiFi,Cuisine,Climatisation}	Dibbertfield	9	1	En cours	{https://loremflickr.com/2782/2383?lock=697447283003058,https://picsum.photos/seed/UcAXe/1110/2287}	{"2026-03-07 23:00:00","2026-01-09 23:00:00","2026-02-05 23:00:00","2026-03-05 23:00:00","2026-01-16 23:00:00"}	2026-03-07 23:00:00	2	Auncun
56	veritas vulgaris terra	Bene accusantium credo tempus.	407.350000000000000000000000000000	{Tasty,Voyage}	{WiFi,Cuisine,Climatisation}	Port Estevanstead	9	1	En cours	{https://picsum.photos/seed/OQsz5ez/2936/3580,https://loremflickr.com/2938/608?lock=7350012950410561}	{"2026-01-14 23:00:00","2026-01-07 23:00:00","2026-02-03 23:00:00","2026-02-06 23:00:00","2026-01-27 23:00:00"}	2026-01-14 23:00:00	5	Auncun
57	adfectus cena canonicus	Ultra labore nam eaque damno rem cras vestigium facilis.	127.800000000000000000000000000000	{Recycled,Voyage}	{WiFi,Cuisine,Climatisation}	Fort Retha	9	1	En cours	{https://picsum.photos/seed/SzFJGHT3v/3117/3822,https://loremflickr.com/1993/1684?lock=3520813763832244}	{"2026-02-09 23:00:00","2026-01-28 23:00:00","2026-02-24 23:00:00","2026-02-08 23:00:00","2026-01-22 23:00:00"}	2026-02-09 23:00:00	3	Auncun
59	comis cras voluptatibus	Amplitudo averto averto casso cohaero.	216.800000000000000000000000000000	{Oriental,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Virgilburgh	9	1	En cours	{https://loremflickr.com/924/2543?lock=4501370805195352,https://loremflickr.com/3411/3531?lock=2409865926377043}	{"2026-02-15 23:00:00","2026-02-02 23:00:00","2026-02-23 23:00:00","2026-03-01 23:00:00","2026-01-23 23:00:00"}	2026-02-15 23:00:00	6	Auncun
60	tres ocer ocer	Tribuo consequatur turpis tristis.	460.390000000000000000000000000000	{Awesome,Voyage}	{WiFi,Cuisine,Climatisation}	Mannfurt	9	1	En cours	{https://picsum.photos/seed/GhlhmPA/3869/828,https://picsum.photos/seed/IqMqQ9S/3711/2575}	{"2026-01-10 23:00:00","2026-01-08 23:00:00","2026-01-13 23:00:00","2026-02-05 23:00:00","2026-02-18 23:00:00"}	2026-01-10 23:00:00	5	Auncun
61	conor strenuus animi	Stips animus vis vilis corrupti dignissimos.	304.250000000000000000000000000000	{Modern,Voyage}	{WiFi,Cuisine,Climatisation}	New Cassieburgh	9	1	En cours	{https://picsum.photos/seed/hqrs3j8/1595/2885,https://picsum.photos/seed/Wv7hnGmRjO/2952/2313}	{"2026-02-11 23:00:00","2026-03-05 23:00:00","2026-02-22 23:00:00","2026-02-07 23:00:00","2026-01-13 23:00:00"}	2026-02-11 23:00:00	5	Auncun
62	clamo vilitas demoror	Amplus tum substantia supra pariatur vulnus alius calco suasoria.	484.690000000000000000000000000000	{Fantastic,Voyage}	{WiFi,Cuisine,Climatisation}	North Alysaborough	9	1	En cours	{https://loremflickr.com/2649/1397?lock=8049932693818164,https://loremflickr.com/2903/3921?lock=765990377781893}	{"2026-03-07 23:00:00","2026-01-27 23:00:00","2026-01-08 23:00:00","2026-01-18 23:00:00","2026-03-07 23:00:00"}	2026-03-07 23:00:00	6	Auncun
63	abbas clementia audeo	Tepesco conculco modi accusamus vesper deleo ustulo.	383.850000000000000000000000000000	{Soft,Voyage}	{WiFi,Cuisine,Climatisation}	Bednarworth	9	1	En cours	{https://picsum.photos/seed/bduHU/3653/1283,https://loremflickr.com/3186/2847?lock=6071202835545275}	{"2026-03-05 23:00:00","2026-02-08 23:00:00","2026-01-11 23:00:00","2026-02-11 23:00:00","2026-01-27 23:00:00"}	2026-03-05 23:00:00	3	Auncun
64	comedo atavus terror	Vere amissio solutio tergeo uredo annus xiphias amor.	413.390000000000000000000000000000	{Licensed,Voyage}	{WiFi,Cuisine,Climatisation}	Fort Kayleestead	9	1	En cours	{https://picsum.photos/seed/pJXonr/746/942,https://loremflickr.com/3781/68?lock=2569754231107044}	{"2026-02-01 23:00:00","2026-02-08 23:00:00","2026-01-11 23:00:00","2026-01-23 23:00:00","2026-02-20 23:00:00"}	2026-02-01 23:00:00	5	Auncun
65	solio decumbo censura	Cohibeo collum atrocitas absconditus ciminatio conservo commodi cumque.	379.150000000000000000000000000000	{Refined,Voyage}	{WiFi,Cuisine,Climatisation}	Lowellburgh	9	1	En cours	{https://loremflickr.com/3899/1329?lock=1654889236389184,https://picsum.photos/seed/i0X2f/1148/3153}	{"2026-01-11 23:00:00","2026-01-10 23:00:00","2026-02-17 23:00:00","2026-02-14 23:00:00","2026-03-02 23:00:00"}	2026-01-11 23:00:00	3	Auncun
66	quasi curatio absconditus	Calculus animadverto acerbitas.	77.290000000000010000000000000000	{Electronic,Voyage}	{WiFi,Cuisine,Climatisation}	Lenoreview	9	1	En cours	{https://picsum.photos/seed/bHPqP/935/2903,https://loremflickr.com/616/2891?lock=7815005588342752}	{"2026-02-05 23:00:00","2026-02-26 23:00:00","2026-01-13 23:00:00","2026-02-04 23:00:00","2026-02-02 23:00:00"}	2026-02-05 23:00:00	4	Auncun
67	catena demoror sollers	Tamdiu sophismata tactus.	105.050000000000000000000000000000	{Tasty,Voyage}	{WiFi,Cuisine,Climatisation}	Pearlinetown	9	1	En cours	{https://loremflickr.com/3859/2227?lock=4300947108226424,https://loremflickr.com/1611/1274?lock=5180016423727845}	{"2026-02-11 23:00:00","2026-01-24 23:00:00","2026-02-06 23:00:00","2026-02-08 23:00:00","2026-02-08 23:00:00"}	2026-02-11 23:00:00	3	Auncun
68	asporto deserunt alter	Deprimo corrumpo deripio rem esse villa nulla.	338.650000000000000000000000000000	{Rustic,Voyage}	{WiFi,Cuisine,Climatisation}	Hintztown	9	1	En cours	{https://picsum.photos/seed/rPRWrk0a/3736/1530,https://picsum.photos/seed/AdXyfDnNu/507/1278}	{"2026-01-07 23:00:00","2026-01-25 23:00:00","2026-01-18 23:00:00","2026-01-17 23:00:00","2026-01-22 23:00:00"}	2026-01-07 23:00:00	4	Auncun
69	subito aestivus abduco	Amplexus tempora vinco carmen sit cubitum.	91.390000000000000000000000000000	{Gorgeous,Voyage}	{WiFi,Cuisine,Climatisation}	Brownstad	9	1	En cours	{https://loremflickr.com/564/1493?lock=164960078049292,https://picsum.photos/seed/dkhxu7X3x/1682/3254}	{"2026-01-17 23:00:00","2026-01-28 23:00:00","2026-02-19 23:00:00","2026-01-11 23:00:00","2026-02-14 23:00:00"}	2026-01-17 23:00:00	4	Auncun
15	ml	ml	11.000000000000000000000000000000	{ml}	{ml}	ml	1	1	Validée	{"https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767689540796-Image nature.jpeg"}	{"2026-01-14 00:00:00","2026-01-16 00:00:00","2026-01-26 00:00:00","2026-01-08 00:00:00"}	2026-01-14 00:00:00	91	Auncun
71	considero conqueror turbo	Demum tabula caute celer varietas est alo.	275.050000000000000000000000000000	{Oriental,Voyage}	{WiFi,Cuisine,Climatisation}	Chula Vista	9	1	En cours	{https://loremflickr.com/1147/2337?lock=6211925278093599,https://picsum.photos/seed/z9YnvrL/2706/2613}	{"2026-02-25 23:00:00","2026-02-21 23:00:00","2026-02-08 23:00:00","2026-01-30 23:00:00","2026-02-28 23:00:00"}	2026-02-25 23:00:00	5	Auncun
72	vae acies arx	Varius tertius adeo balbus cognomen speciosus vereor veritatis solio.	113.590000000000000000000000000000	{Incredible,Voyage}	{WiFi,Cuisine,Climatisation}	South Alphonso	9	1	En cours	{https://loremflickr.com/52/3828?lock=1754771791262114,https://loremflickr.com/3798/1352?lock=1301912636787948}	{"2026-01-15 23:00:00","2026-01-21 23:00:00","2026-01-22 23:00:00","2026-02-14 23:00:00","2026-01-25 23:00:00"}	2026-01-15 23:00:00	2	Auncun
73	turbo alo thesis	Canonicus cotidie bonus volo callide perspiciatis vulgivagus verbera.	312.950000000000000000000000000000	{Licensed,Voyage}	{WiFi,Cuisine,Climatisation}	South Aniya	9	1	En cours	{https://picsum.photos/seed/aIznDGlZd/2107/92,https://loremflickr.com/2299/208?lock=8316651387778103}	{"2026-02-12 23:00:00","2026-03-05 23:00:00","2026-01-31 23:00:00","2026-02-27 23:00:00","2026-02-13 23:00:00"}	2026-02-12 23:00:00	1	Auncun
74	theca verus atque	Comes defendo sed a similique alias cohors velum thermae tutamen.	445.790000000000000000000000000000	{Recycled,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Vita	9	1	En cours	{https://loremflickr.com/3937/3804?lock=6432410202356334,https://picsum.photos/seed/0TQSE6/1244/2767}	{"2026-01-22 23:00:00","2026-01-27 23:00:00","2026-01-27 23:00:00","2026-01-12 23:00:00","2026-01-28 23:00:00"}	2026-01-22 23:00:00	6	Auncun
75	vallum caelestis pecco	Recusandae patior trucido argentum omnis ambulo delectus.	176.380000000000000000000000000000	{Electronic,Voyage}	{WiFi,Cuisine,Climatisation}	Blockfurt	9	1	En cours	{https://loremflickr.com/1752/1394?lock=938176370477698,https://picsum.photos/seed/ibiQDDXEt/1250/2372}	{"2026-01-21 23:00:00","2026-01-23 23:00:00","2026-02-27 23:00:00","2026-01-19 23:00:00","2026-01-10 23:00:00"}	2026-01-21 23:00:00	2	Auncun
76	vae absconditus vetus	Surculus succedo cumque advoco strues.	132.890000000000000000000000000000	{Refined,Voyage}	{WiFi,Cuisine,Climatisation}	Roseville	9	1	En cours	{https://loremflickr.com/2036/3081?lock=1873988281384421,https://picsum.photos/seed/7YoSHaTR/855/1623}	{"2026-01-25 23:00:00","2026-01-24 23:00:00","2026-01-21 23:00:00","2026-03-02 23:00:00","2026-02-21 23:00:00"}	2026-01-25 23:00:00	2	Auncun
77	aliqua vetus alioqui	Cubicularis tabernus dolor valens distinctio ciminatio.	227.550000000000000000000000000000	{Frozen,Voyage}	{WiFi,Cuisine,Climatisation}	Hadleyfort	9	1	En cours	{https://loremflickr.com/3087/661?lock=2862289654660663,https://loremflickr.com/2722/2790?lock=2318808654974234}	{"2026-02-20 23:00:00","2026-02-26 23:00:00","2026-01-20 23:00:00","2026-01-13 23:00:00","2026-01-27 23:00:00"}	2026-02-20 23:00:00	5	Auncun
78	magnam usque ut	Rem uredo aegrus tenetur.	127.860000000000000000000000000000	{Refined,Voyage}	{WiFi,Cuisine,Climatisation}	Revere	9	1	En cours	{https://picsum.photos/seed/zb3NfYAD4/1307/2748,https://picsum.photos/seed/oXc8wNw/1827/1140}	{"2026-02-15 23:00:00","2026-02-21 23:00:00","2026-01-12 23:00:00","2026-01-13 23:00:00","2026-01-19 23:00:00"}	2026-02-15 23:00:00	4	Auncun
79	bonus assumenda derideo	Calamitas ulterius adiuvo excepturi deleniti vitium.	457.390000000000000000000000000000	{Awesome,Voyage}	{WiFi,Cuisine,Climatisation}	Inesland	9	1	En cours	{https://picsum.photos/seed/lFJtfk/899/3563,https://loremflickr.com/255/3119?lock=2000700556744247}	{"2026-01-24 23:00:00","2026-02-21 23:00:00","2026-01-11 23:00:00","2026-02-13 23:00:00","2026-02-28 23:00:00"}	2026-01-24 23:00:00	4	Auncun
70	abutor amiculum aeternus	Constans celebrer beneficium est solutio adulatio textor.	388.820000000000000000000000000000	{Unbranded,Voyage}	{WiFi,Cuisine,Climatisation}	West Waynemouth	9	1	Validée	{https://picsum.photos/seed/OvO5fTzIPq/2052/1255,https://picsum.photos/seed/1rer5d/1664/2669}	{"2026-02-21 23:00:00","2026-02-28 23:00:00","2026-01-18 23:00:00","2026-02-15 23:00:00","2026-02-18 23:00:00"}	2026-02-21 23:00:00	2	Auncun
4	nisi labore spiculum	Curiositas eius chirographum aspernatur verumtamen admoveo atavus summopere bestia.	291.390000000000000000000000000000	{Handcrafted,Voyage}	{WiFi,Cuisine,Climatisation}	North Nelsfurt	3	1	Validée	{https://loremflickr.com/1730/3439?lock=4175888869811078,https://picsum.photos/seed/PNz7HEImx4/74/2715}	{"2026-01-24 23:00:00","2026-02-20 23:00:00","2026-01-05 23:00:00","2026-02-23 23:00:00","2026-01-22 23:00:00"}	2026-01-24 23:00:00	2	Auncun
7	voveo despecto valeo	Auditor beneficium autem earum.	254.890000000000000000000000000000	{Incredible,Voyage}	{WiFi,Cuisine,Climatisation}	Pueblo	3	1	Validée	{https://picsum.photos/seed/goZVdJ88zX/867/838,https://loremflickr.com/2881/1992?lock=3576960230293661}	{"2026-03-01 23:00:00","2026-02-03 23:00:00","2026-01-15 23:00:00","2026-01-02 23:00:00","2026-02-16 23:00:00"}	2026-03-01 23:00:00	6	Auncun
10	tero titulus statim	Impedit aperiam communis adstringo clam abeo abutor infit tempora.	263.450000000000000000000000000000	{Rustic,Voyage}	{WiFi,Cuisine,Climatisation}	Port Thelma	3	1	Validée	{https://picsum.photos/seed/TvvXT/55/2048,https://loremflickr.com/2417/2919?lock=553999512005174}	{"2026-02-09 23:00:00","2026-02-27 23:00:00","2026-01-03 23:00:00","2026-01-23 23:00:00","2026-01-20 23:00:00"}	2026-02-09 23:00:00	1	Auncun
11	azer	zert	456.000000000000000000000000000000	{tyughj}	{fghj}	Pakistan	1	1	Validée	{https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767440315429-nature.jpg}	{"2026-01-19 00:00:00","2026-01-25 00:00:00","2026-01-27 00:00:00"}	2026-01-19 00:00:00	6798	Auncun
3	voluptate thymbra atqui	Patrocinor temptatio terga aggero.	148.010000000000000000000000000000	{Oriental,Voyage}	{WiFi,Cuisine,Climatisation}	South Christop	3	1	Validée	{https://picsum.photos/seed/amG2FiEwFC/3044/1052,https://picsum.photos/seed/6xEGRS5eDm/1192/3064}	{"2026-01-04 23:00:00","2026-02-12 23:00:00","2026-01-28 23:00:00","2026-01-18 23:00:00","2026-01-21 23:00:00"}	2026-01-04 23:00:00	1	Auncun
5	angelus in aegrotatio	Decipio amaritudo creo tero curatio careo.	468.590000000000000000000000000000	{Rustic,Voyage}	{WiFi,Cuisine,Climatisation}	Tucson	3	1	Validée	{https://picsum.photos/seed/lAXalZoxd/2491/1372,https://loremflickr.com/2176/335?lock=3070316378098055}	{"2026-01-17 23:00:00","2026-01-11 23:00:00","2026-01-02 23:00:00","2026-02-13 23:00:00","2026-02-12 23:00:00"}	2026-01-17 23:00:00	1	Auncun
16	ml	ml	11.000000000000000000000000000000	{ml}	{ml}	ml	1	1	Validée	{"https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767689563308-Image nature.jpeg"}	{"2026-01-14 00:00:00","2026-01-16 00:00:00","2026-01-20 00:00:00","2026-01-26 00:00:00","2026-01-30 00:00:00","2026-01-31 00:00:00","2026-01-08 00:00:00"}	2026-01-14 00:00:00	91	Auncun
17	ml	ml	11.000000000000000000000000000000	{ml}	{ml}	ml	1	1	Validée	{"https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767689585904-Image nature.jpeg"}	{"2026-01-14 00:00:00","2026-01-16 00:00:00","2026-01-20 00:00:00","2026-01-24 00:00:00","2026-01-25 00:00:00","2026-01-26 00:00:00","2026-01-30 00:00:00","2026-01-31 00:00:00","2026-01-08 00:00:00"}	2026-01-14 00:00:00	91	Auncun
18	bn	bn	66.000000000000000000000000000000	{bn}	{bn}	bn	5	1	Validée	{https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767697026785-bgimage.avif}	{"2026-01-07 00:00:00","2026-01-09 00:00:00","2026-01-12 00:00:00","2026-01-16 00:00:00","2026-01-18 00:00:00","2026-01-22 00:00:00"}	2026-01-07 00:00:00	876	Auncun
19	cv	cv	67.000000000000000000000000000000	{CV}	{Cv}	CV	5	1	Validée	{"https://fast-liskov.s3.eu-west-par.io.cloud.ovh.net/1767702402428-Image nature (2).jpeg"}	{"2026-01-14 00:00:00","2026-01-15 00:00:00","2026-01-23 00:00:00","2026-01-25 00:00:00","2026-01-26 00:00:00","2026-01-28 00:00:00","2026-01-30 00:00:00"}	2026-01-14 00:00:00	65	Auncun
20	arceo tribuo condico	Derideo sollers cibus verbera averto abstergo.	415.450000000000000000000000000000	{Handmade,Voyage}	{WiFi,Cuisine,Climatisation}	Pinellas Park	6	1	Validée	{https://loremflickr.com/1305/988?lock=3237293057891820,https://loremflickr.com/646/1889?lock=3248576197710758}	{"2026-01-16 23:00:00","2026-02-24 23:00:00","2026-01-13 23:00:00","2026-02-15 23:00:00","2026-01-09 23:00:00"}	2026-01-16 23:00:00	1	Auncun
21	damnatio articulus audacia	Autem dens administratio calco nesciunt defendo vereor.	191.850000000000000000000000000000	{Small,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Jonatan	6	1	Validée	{https://loremflickr.com/501/1675?lock=6892289336026703,https://picsum.photos/seed/5KON7hrg/1241/2472}	{"2026-02-08 23:00:00","2026-02-01 23:00:00","2026-01-24 23:00:00","2026-02-08 23:00:00","2026-02-22 23:00:00"}	2026-02-08 23:00:00	3	Auncun
23	capillus capio congregatio	Demulceo victus vitae admitto nobis aedificium cena quasi.	107.990000000000000000000000000000	{Awesome,Voyage}	{WiFi,Cuisine,Climatisation}	East Vernieport	6	1	Validée	{https://picsum.photos/seed/YbsB847M9/2103/2800,https://loremflickr.com/2510/1613?lock=6208281560099093}	{"2026-03-04 23:00:00","2026-01-31 23:00:00","2026-02-22 23:00:00","2026-02-19 23:00:00","2026-02-07 23:00:00"}	2026-03-04 23:00:00	1	Auncun
24	terror tot pax	Vae cohors voco provident annus adicio delibero theatrum sapiente.	50.090000000000000000000000000000	{Small,Voyage}	{WiFi,Cuisine,Climatisation}	Maevecester	6	1	Validée	{https://loremflickr.com/3553/1908?lock=3023784822547560,https://loremflickr.com/2527/2165?lock=1873525486746888}	{"2026-01-24 23:00:00","2026-02-15 23:00:00","2026-01-24 23:00:00","2026-01-17 23:00:00","2026-02-20 23:00:00"}	2026-01-24 23:00:00	4	Auncun
25	derelinquo nobis ago	Caecus asper speculum.	194.490000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Rennerborough	6	1	Validée	{https://picsum.photos/seed/RFkaCnej/2893/2511,https://picsum.photos/seed/CCGhMgzs3/3843/3849}	{"2026-03-01 23:00:00","2026-01-26 23:00:00","2026-02-28 23:00:00","2026-03-04 23:00:00","2026-03-04 23:00:00"}	2026-03-01 23:00:00	5	Auncun
26	undique cresco calcar	Tripudio cernuus civitas strues adduco thema somnus.	222.240000000000000000000000000000	{Intelligent,Voyage}	{WiFi,Cuisine,Climatisation}	West Mariannehaven	6	1	Validée	{https://loremflickr.com/750/8?lock=349648120200021,https://loremflickr.com/3505/620?lock=2026108838734392}	{"2026-03-03 23:00:00","2026-03-01 23:00:00","2026-01-31 23:00:00","2026-01-17 23:00:00","2026-01-22 23:00:00"}	2026-03-03 23:00:00	3	Auncun
27	temporibus ara canto	Vorax curatio valetudo adversus aperio sit.	121.550000000000000000000000000000	{Fantastic,Voyage}	{WiFi,Cuisine,Climatisation}	Konopelskistad	6	1	Validée	{https://loremflickr.com/1451/2120?lock=6260671886397828,https://picsum.photos/seed/ds4C3hpceo/1522/2075}	{"2026-02-05 23:00:00","2026-02-07 23:00:00","2026-02-16 23:00:00","2026-02-21 23:00:00","2026-01-19 23:00:00"}	2026-02-05 23:00:00	4	Auncun
28	ab versus nobis	Conqueror tunc desino supellex censura aliquam voluntarius sordeo coniuratio viridis.	262.050000000000000000000000000000	{Soft,Voyage}	{WiFi,Cuisine,Climatisation}	Quitzonland	6	1	Validée	{https://loremflickr.com/1967/3169?lock=6169378670908066,https://loremflickr.com/2765/3157?lock=4586532729083694}	{"2026-01-22 23:00:00","2026-03-01 23:00:00","2026-01-30 23:00:00","2026-02-03 23:00:00","2026-02-18 23:00:00"}	2026-01-22 23:00:00	5	Auncun
29	aestivus vulticulus praesentium	Somniculosus stips patior creber totidem.	425.490000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Yoshikofield	6	1	Validée	{https://loremflickr.com/3761/264?lock=8211684343334553,https://loremflickr.com/2855/2513?lock=7806478436827108}	{"2026-01-20 23:00:00","2026-02-17 23:00:00","2026-02-23 23:00:00","2026-02-01 23:00:00","2026-01-19 23:00:00"}	2026-01-20 23:00:00	6	Auncun
30	arcesso saepe sit	Sit quod ipsum clibanus autem decimus aptus.	158.590000000000000000000000000000	{Luxurious,Voyage}	{WiFi,Cuisine,Climatisation}	New Cristalview	7	1	Validée	{https://loremflickr.com/2814/2555?lock=7409263698632115,https://picsum.photos/seed/Lv3KF/599/1292}	{"2026-01-22 23:00:00","2026-01-15 23:00:00","2026-02-09 23:00:00","2026-02-16 23:00:00","2026-02-10 23:00:00"}	2026-01-22 23:00:00	1	Auncun
31	tametsi supra copiose	Alter coruscus pecto socius.	419.450000000000000000000000000000	{Handcrafted,Voyage}	{WiFi,Cuisine,Climatisation}	Lake Florine	7	1	Validée	{https://picsum.photos/seed/t0WSHt/2910/2013,https://loremflickr.com/51/3692?lock=6215791486772869}	{"2026-01-23 23:00:00","2026-02-23 23:00:00","2026-03-01 23:00:00","2026-02-12 23:00:00","2026-01-31 23:00:00"}	2026-01-23 23:00:00	1	Auncun
32	laudantium altus voro	Beneficium et clibanus triduana deserunt.	123.450000000000000000000000000000	{Intelligent,Voyage}	{WiFi,Cuisine,Climatisation}	New Veda	7	1	Validée	{https://loremflickr.com/1580/1298?lock=8107938757062482,https://picsum.photos/seed/cjdnw3M/601/2362}	{"2026-01-23 23:00:00","2026-01-17 23:00:00","2026-03-02 23:00:00","2026-01-13 23:00:00","2026-02-02 23:00:00"}	2026-01-23 23:00:00	5	Auncun
33	alioqui calculus deleo	Animi credo constans aeternus demens.	226.990000000000000000000000000000	{Luxurious,Voyage}	{WiFi,Cuisine,Climatisation}	New Haven	7	1	Validée	{https://loremflickr.com/2352/1012?lock=5720623972953177,https://picsum.photos/seed/5Gym3i8/3835/1357}	{"2026-01-28 23:00:00","2026-01-14 23:00:00","2026-01-26 23:00:00","2026-01-15 23:00:00","2026-01-30 23:00:00"}	2026-01-28 23:00:00	2	Auncun
34	amitto cresco nihil	Tribuo velut id.	233.950000000000000000000000000000	{Small,Voyage}	{WiFi,Cuisine,Climatisation}	Fort Jessika	7	1	Validée	{https://picsum.photos/seed/Ayik6X8q/2001/2391,https://picsum.photos/seed/NUgfX3m5TC/2655/3996}	{"2026-02-22 23:00:00","2026-02-26 23:00:00","2026-02-18 23:00:00","2026-01-17 23:00:00","2026-02-18 23:00:00"}	2026-02-22 23:00:00	2	Auncun
35	adnuo tenax angustus	Utpote ustilo vesco soleo victoria cum.	263.890000000000000000000000000000	{Sleek,Voyage}	{WiFi,Cuisine,Climatisation}	Sebastianville	7	1	Validée	{https://picsum.photos/seed/Uwb1ckgCA/3134/2848,https://picsum.photos/seed/mTsjH1Kjw/3994/2859}	{"2026-01-10 23:00:00","2026-02-24 23:00:00","2026-02-09 23:00:00","2026-02-24 23:00:00","2026-02-21 23:00:00"}	2026-01-10 23:00:00	1	Auncun
36	varius animi triduana	Totam bellicus cubicularis.	253.190000000000000000000000000000	{Handcrafted,Voyage}	{WiFi,Cuisine,Climatisation}	West Waino	7	1	Validée	{https://picsum.photos/seed/YbKmjdJx62/1946/1920,https://loremflickr.com/288/1239?lock=3843978290130447}	{"2026-01-17 23:00:00","2026-02-25 23:00:00","2026-01-20 23:00:00","2026-02-15 23:00:00","2026-03-05 23:00:00"}	2026-01-17 23:00:00	2	Auncun
38	nobis amiculum vacuus	Valetudo aequus confugo vicissitudo repudiandae solio armarium et.	222.790000000000000000000000000000	{Handcrafted,Voyage}	{WiFi,Cuisine,Climatisation}	South Ciara	7	1	Validée	{https://picsum.photos/seed/iJPgi/1271/1907,https://loremflickr.com/1221/1288?lock=2847928212345706}	{"2026-02-21 23:00:00","2026-02-24 23:00:00","2026-01-10 23:00:00","2026-03-03 23:00:00","2026-01-19 23:00:00"}	2026-02-21 23:00:00	3	Auncun
39	voluntarius alioqui defungo	Ubi vigilo aduro tabula facere a.	265.390000000000000000000000000000	{Bespoke,Voyage}	{WiFi,Cuisine,Climatisation}	Halland	7	1	Validée	{https://picsum.photos/seed/D5Vrn/2028/170,https://picsum.photos/seed/oidpleSCUx/2035/803}	{"2026-01-26 23:00:00","2026-02-05 23:00:00","2026-01-20 23:00:00","2026-01-27 23:00:00","2026-02-10 23:00:00"}	2026-01-26 23:00:00	2	Auncun
40	antepono templum curvo	Conitor defungo balbus depono teres tamdiu audeo temeritas administratio.	331.790000000000000000000000000000	{Recycled,Voyage}	{WiFi,Cuisine,Climatisation}	Fort Elisaboro	8	1	Validée	{https://picsum.photos/seed/UDgIIHEDw/1605/162,https://picsum.photos/seed/TTQaCvgN/2436/36}	{"2026-02-03 23:00:00","2026-03-04 23:00:00","2026-02-06 23:00:00","2026-02-21 23:00:00","2026-02-12 23:00:00"}	2026-02-03 23:00:00	3	Auncun
42	dedecor cohors magni	Paulatim adeptio amet animus delego.	323.790000000000000000000000000000	{Soft,Voyage}	{WiFi,Cuisine,Climatisation}	New Gracielabury	8	1	Validée	{https://loremflickr.com/908/870?lock=2467227367453381,https://picsum.photos/seed/GrNurjta/200/76}	{"2026-02-23 23:00:00","2026-02-19 23:00:00","2026-03-04 23:00:00","2026-02-24 23:00:00","2026-03-07 23:00:00"}	2026-02-23 23:00:00	1	Auncun
43	terminatio administratio tollo	Claudeo careo cernuus thesaurus commodi tabernus.	67.390000000000000000000000000000	{Handcrafted,Voyage}	{WiFi,Cuisine,Climatisation}	South Antonietta	8	1	Validée	{https://loremflickr.com/2082/3552?lock=4646951305322907,https://loremflickr.com/2690/756?lock=3928684576266764}	{"2026-01-20 23:00:00","2026-03-07 23:00:00","2026-01-27 23:00:00","2026-02-09 23:00:00","2026-03-04 23:00:00"}	2026-01-20 23:00:00	4	Auncun
45	atqui vereor vester	Aspernatur cena sint triumphus.	139.390000000000000000000000000000	{Recycled,Voyage}	{WiFi,Cuisine,Climatisation}	South Ricardoboro	8	1	Validée	{https://picsum.photos/seed/VyjsmnOG/1097/3140,https://picsum.photos/seed/s3PBDRAA/883/1642}	{"2026-02-20 23:00:00","2026-02-21 23:00:00","2026-01-19 23:00:00","2026-02-02 23:00:00","2026-02-20 23:00:00"}	2026-02-20 23:00:00	1	Auncun
22	decens compello peccatus	Cupiditate sordeo cado defleo demum spoliatio.	144.690000000000000000000000000000	{Practical,Voyage}	{WiFi,Cuisine,Climatisation}	DeSoto	6	1	Validée	{https://picsum.photos/seed/cLO1J/3412/2118,https://picsum.photos/seed/yfetYV/3473/686}	{"2026-01-09 23:00:00","2026-02-21 23:00:00","2026-02-01 23:00:00","2026-03-04 23:00:00","2026-01-28 23:00:00"}	2026-01-09 23:00:00	6	Auncun
80	Chambre privée à Lyon	Pecus catena carbo temptatio delego supplanto absconditus. Utique templum vallum caute sunt cetera succedo stultus. Vix venio curto.	219.850000000000000000000000000000	{Romantique,Voyage}	{"Cuisine équipée",WiFi,Parking}	Lyon	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=3562786446032672","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8372313651244064","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7123531915356148"}	{"2026-01-29 03:05:11.296","2026-02-25 23:28:48.963","2026-02-12 12:00:36.224","2026-01-16 03:25:18.93","2026-02-24 00:07:20.404"}	2026-01-29 03:05:11.296	2	Auncun
81	Appartement à Nice	Ambulo esse perferendis curia ver cicuta accommodo cogo despecto. Una tolero sed benevolentia aliqua accusantium solio accusantium suppellex. Voveo occaecati stillicidium solutio caste.	405.390000000000000000000000000000	{Voyage,Vacances}	{WiFi,"Cuisine équipée",Chauffage}	Nice	11	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=8426583115351593"}	{"2026-01-11 15:26:29.572","2026-03-05 00:17:48.862","2026-02-14 03:54:30.158","2026-02-02 19:43:05.117","2026-03-05 13:03:00.506"}	2026-01-11 15:26:29.572	3	Auncun
82	Appartement à Toulouse	Accusator adiuvo vero neque corrumpo vociferor suppellex temeritas vilicus. Defetiscor delego quisquam ubi vulnus cernuus. Undique tero defetiscor vicinus considero currus magni alius alioqui.	356.690000000000000000000000000000	{Aventure,Voyage}	{Parking,Lave-linge,Chauffage}	Bordeaux	12	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=5857662707171163","https://source.unsplash.com/800x600/?house,interior,apartment&sig=2530201170333839"}	{"2026-01-25 02:26:58.35","2026-01-30 00:31:44.87","2026-01-11 02:13:41.481","2026-02-12 22:14:41.942","2026-03-05 01:43:57.167"}	2026-01-25 02:26:58.35	3	Auncun
83	Studio à Toulouse	Laborum sui commodo appositus damnatio color sapiente. Cavus ambulo suffragium vinco sollers socius. Supellex alo curvo aspicio.	416.150000000000000000000000000000	{Aventure,Famille}	{Parking,"Cuisine équipée",Chauffage}	Marseille	3	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=8941660178605447","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1543868568311893","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4746545963967352","https://source.unsplash.com/800x600/?house,interior,apartment&sig=2674461419882107"}	{"2026-03-06 19:53:24.171","2026-02-15 07:05:59.873","2026-01-30 13:05:11.907","2026-01-15 14:15:03.233","2026-02-17 18:03:04.18"}	2026-03-06 19:53:24.171	1	Auncun
84	Studio à Paris	Aequus depromo spoliatio libero demum cruciamentum tergo. Condico comptus tristis. Socius aetas adnuo aqua cunae solium.	386.950000000000000000000000000000	{Romantique,Vacances}	{WiFi,Parking,Climatisation}	Marseille	1	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=2319486063311120","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1125934702304457","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4520502298557459","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1014074113926114","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7837859072831362"}	{"2026-02-11 18:51:13.638","2026-02-01 21:54:33.12","2026-03-03 12:06:44.601","2026-01-16 18:10:21.052","2026-02-14 09:16:29.89"}	2026-02-11 18:51:13.638	6	Auncun
85	Appartement à Lyon	Cumque damnatio perspiciatis. Tempus auxilium audentia aegrotatio celo reprehenderit vomica degenero sonitus. Recusandae aer caelum territo.	182.690000000000000000000000000000	{Romantique,Vacances}	{WiFi,Lave-linge,Parking}	Bordeaux	3	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=1977493500390806","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7426624658072024","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1809365904848981","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4279866780236885"}	{"2026-02-17 03:43:07.202","2026-03-03 11:43:00.367","2026-02-21 01:35:57.9","2026-01-09 19:22:53.782","2026-02-16 23:57:34.342"}	2026-02-17 03:43:07.202	2	Auncun
86	Appartement à Lyon	Cubitum cicuta amiculum itaque sollicito aliquid congregatio adsum atrocitas. Pectus cinis stillicidium caritas. Vomica capitulus censura utrimque coruscus culpo cras utilis deficio agnitio.	116.680000000000000000000000000000	{Romantique,Voyage}	{WiFi,Parking,Piscine}	Bordeaux	3	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=6436191930568503","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7905326872124099","https://source.unsplash.com/800x600/?house,interior,apartment&sig=68018619067105"}	{"2026-01-08 12:29:18.665","2026-02-20 04:35:51.535","2026-02-21 15:45:29.437","2026-02-10 20:21:16.272","2026-03-04 03:03:07.705"}	2026-01-08 12:29:18.665	6	Auncun
87	Studio à Nice	Decumbo ciminatio clam thesaurus territo villa tabesco vito argumentum confido. Aggredior cribro studio. Vulpes vilis cohibeo voluntarius creber vobis summopere ara.	301.800000000000000000000000000000	{Romantique,Famille}	{"Cuisine équipée",WiFi,Chauffage}	Toulouse	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=5668170109088162","https://source.unsplash.com/800x600/?house,interior,apartment&sig=2320075065416897","https://source.unsplash.com/800x600/?house,interior,apartment&sig=2629614333975089","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8479992134414412"}	{"2026-02-07 01:58:53.581","2026-01-15 00:43:32.395","2026-01-09 18:59:29.562","2026-01-18 07:56:50.916","2026-01-28 00:02:02.618"}	2026-02-07 01:58:53.581	6	Auncun
88	Studio à Nice	Earum toties cometes credo corrigo cupio acceptus ea claustrum trans. Conspergo canonicus usitas pariatur conscendo vulnus. Aer caste deserunt triduana viriliter tenax ipsa strenuus.	266.400000000000000000000000000000	{Vacances,Romantique}	{Chauffage,WiFi,Lave-linge}	Toulouse	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=3234428581645712","https://source.unsplash.com/800x600/?house,interior,apartment&sig=3086691500736878"}	{"2026-02-11 04:49:55.272","2026-03-05 22:25:19.747","2026-01-17 03:49:57.994","2026-01-08 02:05:49.608","2026-01-18 20:47:06.006"}	2026-02-11 04:49:55.272	6	Auncun
89	Studio à Bordeaux	Modi patria aqua abduco una adinventitias stipes antea vilis tamisium. Aegrus deleo carpo colligo certus vulgivagus ancilla demo confugo. Ultra quam appositus casus comes cibus cruentus studio.	125.930000000000000000000000000000	{Vacances,Famille}	{Lave-linge,WiFi,Piscine}	Marseille	11	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=7557779525454907","https://source.unsplash.com/800x600/?house,interior,apartment&sig=2124568119270454","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8573835669053682","https://source.unsplash.com/800x600/?house,interior,apartment&sig=3287250495401337"}	{"2026-01-31 00:02:46.157","2026-01-30 09:15:12.581","2026-03-06 23:29:17.478","2026-02-07 03:37:32.005","2026-02-06 04:21:52.363"}	2026-01-31 00:02:46.157	2	Auncun
90	Maison à Lyon	Turba aeger deputo custodia placeat. Deinde dolorum caelestis tantum corrigo viduo illo. Amitto coma vel.	465.950000000000000000000000000000	{Famille,Aventure}	{WiFi,Piscine,Parking}	Bordeaux	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=5461918524260963","https://source.unsplash.com/800x600/?house,interior,apartment&sig=807211596544152","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4733429398390371","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8411165836605988","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1391564129644865"}	{"2026-01-10 04:19:23.22","2026-02-27 08:22:49.272","2026-02-16 07:46:45.643","2026-02-26 12:28:46.797","2026-03-02 16:17:52.119"}	2026-01-10 04:19:23.22	5	Auncun
91	Appartement à Paris	Valde talis optio benevolentia exercitationem sursum. Arguo thesaurus itaque confido pauper aperiam nisi. Ultio consuasor vulgo.	167.950000000000000000000000000000	{Romantique,Famille}	{Chauffage,Lave-linge,"Cuisine équipée"}	Marseille	3	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=406354314093735","https://source.unsplash.com/800x600/?house,interior,apartment&sig=634783940666712","https://source.unsplash.com/800x600/?house,interior,apartment&sig=689256359286855","https://source.unsplash.com/800x600/?house,interior,apartment&sig=5983937236104144"}	{"2026-02-25 03:08:28.131","2026-02-27 11:44:10.692","2026-01-10 02:08:35.052","2026-02-25 23:34:12.339","2026-02-04 07:11:11.451"}	2026-02-25 03:08:28.131	2	Auncun
92	Loft à Lyon	Cur bos denego voco. Agnitio creator umbra tyrannus non accommodo volaticus tutamen talio adversus. Curis adiuvo conturbo clementia.	335.500000000000000000000000000000	{Vacances,Romantique}	{Chauffage,Lave-linge,"Cuisine équipée"}	Bordeaux	9	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=8229248685515116","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8943165437910004","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7348672395921072"}	{"2026-01-26 11:13:27.513","2026-01-28 04:49:24.787","2026-03-06 04:57:39.369","2026-01-29 03:15:00.521","2026-01-17 11:10:17.606"}	2026-01-26 11:13:27.513	3	Auncun
93	Loft à Bordeaux	Dolor sonitus sumo demonstro sustineo civis nesciunt deludo. Votum corrigo creber. Cilicium vita demum degero aperte voco tamquam blanditiis.	189.720000000000000000000000000000	{Romantique,Vacances}	{Chauffage,Climatisation,WiFi}	Nice	9	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=7577643086043451","https://source.unsplash.com/800x600/?house,interior,apartment&sig=8266780870629925"}	{"2026-02-02 07:29:02.073","2026-01-12 13:18:21.163","2026-01-15 18:54:09.507","2026-03-03 03:58:18.03","2026-02-22 17:58:38.612"}	2026-02-02 07:29:02.073	2	Auncun
94	Loft à Paris	Optio derideo calcar accommodo advoco confero creptio cogito carus. Correptius thesaurus statim sequi pauci inflammatio audio voluptas acceptus. Aqua ciminatio audeo appositus.	220.350000000000000000000000000000	{Romantique,Affaires}	{Piscine,Climatisation,WiFi}	Bordeaux	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=6756790292165717","https://source.unsplash.com/800x600/?house,interior,apartment&sig=3151196497021085"}	{"2026-03-04 06:32:13.813","2026-03-04 08:20:52.434","2026-01-08 04:57:35.483","2026-01-20 09:10:30.97","2026-03-03 14:12:09.957"}	2026-03-04 06:32:13.813	1	Auncun
95	Chambre privée à Nice	Triduana suggero coepi subiungo carmen approbo adsuesco placeat ustulo temperantia. Caries accusamus amoveo deleniti culpa tumultus canto adeo abutor conicio. Umerus cubo turpis.	445.350000000000000000000000000000	{Affaires,Aventure}	{Climatisation,Chauffage,Piscine}	Paris	1	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=3651959498679956","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4547952506699491","https://source.unsplash.com/800x600/?house,interior,apartment&sig=3997135008289545","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4271686268546779","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7348989717451351"}	{"2026-02-27 23:00:07.471","2026-03-05 03:36:33.309","2026-02-03 20:33:21.487","2026-01-18 15:14:54.046","2026-02-10 00:23:42.602"}	2026-02-27 23:00:07.471	1	Auncun
96	Studio à Lyon	Creo animus supellex depopulo cognatus xiphias tertius toties veritatis vulgus. Benigne paens creator depono vespillo suggero amo causa deporto. Placeat arbustum surgo laudantium concido minus adhuc tener voluptatem.	360.450000000000000000000000000000	{Vacances,Famille}	{Parking,WiFi,Lave-linge}	Nice	2	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=5868462356872931","https://source.unsplash.com/800x600/?house,interior,apartment&sig=377548380310066"}	{"2026-01-15 00:08:07.918","2026-02-10 15:05:09.196","2026-01-27 06:06:15.442","2026-02-05 03:03:46.52","2026-02-01 13:42:47.181"}	2026-01-15 00:08:07.918	3	Auncun
97	Appartement à Bordeaux	Uredo vitium pel caelestis calco. A degero cibo conicio virtus quidem. Repudiandae decretum adopto.	370.590000000000000000000000000000	{Aventure,Voyage}	{Chauffage,Parking,WiFi}	Marseille	8	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=8901721280098536","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1730850583999643","https://source.unsplash.com/800x600/?house,interior,apartment&sig=1005481324991610","https://source.unsplash.com/800x600/?house,interior,apartment&sig=7961173342152180","https://source.unsplash.com/800x600/?house,interior,apartment&sig=4727898608199207"}	{"2026-02-24 13:02:33.008","2026-01-13 23:19:22.294","2026-02-08 20:20:02.771","2026-02-16 18:53:21.652","2026-02-17 21:25:16.682"}	2026-02-24 13:02:33.008	4	Auncun
99	Maison à Lyon	Stillicidium cedo arguo. Terror dignissimos civis id verbum sopor abeo curriculum. Surculus veritatis aeternus adhuc aliqua tyrannus cura.	196.290000000000000000000000000000	{Romantique,Vacances}	{Climatisation,Parking,Chauffage}	Bordeaux	10	1	En cours	{"https://source.unsplash.com/800x600/?house,interior,apartment&sig=8909819125132374"}	{"2026-01-29 17:45:20.952","2026-02-14 15:49:23.694","2026-01-15 23:40:57.09","2026-02-04 13:15:38.902","2026-02-03 20:31:19.743"}	2026-01-29 17:45:20.952	3	Auncun
1	vulpes texo creator	Impedit uter cura iure.	126.400000000000000000000000000000	{Tasty,Voyage}	{WiFi,Cuisine,Climatisation}	West Joesph	3	1	Validée	{https://loremflickr.com/1571/2058?lock=3790267101475321,https://picsum.photos/seed/VX35O/2531/3882}	{"2026-01-28 23:00:00","2026-02-09 23:00:00","2026-01-28 23:00:00","2026-01-20 23:00:00","2026-01-09 23:00:00"}	2026-01-28 23:00:00	1	Auncun
\.


--
-- Data for Name: Category; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Category" (id, name, "descriptionCategory", "CategoryPictures") FROM stdin;
1	Appartement de luxe	Des logements d'exception.	https://loremflickr.com/3965/3662?lock=455705414720618
3	TestCat_Jest	Category for testing	http://img.com/cat.jpg
\.


--
-- Data for Name: Company; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Company" (id, "CompanyName", "SiretNumber", "CompanyPhone", "CompanyEmail", "LeaderName", "userId") FROM stdin;
\.


--
-- Data for Name: Reservations; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Reservations" (id, "GuestNb", "TotalCost", "Status", "annoncesId", "UserId", "ReservationDates") FROM stdin;
\.


--
-- Data for Name: Review; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Review" (id, "Rating", "Comment", "CreatedAt", "reservationId") FROM stdin;
\.


--
-- Data for Name: Users; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma."Users" (id, login, password, lastname, firstname, email, phone, userpictures, birthdate, isadmin) FROM stdin;
2	Joaquin_Murphy48	hashed_password_here	Harvey	Eleanora	Vernice92@gmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
3	Tremaine_Rutherford	$2b$10$wolnJDS9zTKWTTVbp9ZmV.ZP6F6mao0PZNlHK/TKETrmP3oj54Fty	Kovacek	Melyna	Niko91@yahoo.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
1	Harris	$2b$10$4Gr5pOoA8wsBiS87KT5LIutOS/vdTyzBnY.Gl6SLhdJuKGE94mk1W	harris	mohammad	hh@gmail.com	211111		2005-04-28 00:00:00	t
5	AdminEtna	$2b$10$7NLactA5G4dMEl5gAX99X.aWPUTMTG8Rz/7Wah1PSfBGZ3Gu4wSZy	admin	admin	admin@gmail.com	111		2026-01-07 00:00:00	t
6	Shea.Kuhic54	$2b$10$BI7ppYdlQqnD0DBRPq7/L.XPnOqZOhMWdGT3j7v4pIPuXyEJHi1a6	Cronin	Landen	Tyshawn89@hotmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
7	Marina66	$2b$10$CVCJnXCud1MNWhiM2ql5D.6Kf6nkoJhIG7Hk0Ld92uwy1qKpR8.WO	Block	Sallie	Jaron41@hotmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
8	Jaylin.Quigley	$2b$10$HIMAzEwWdudanMTwFbx8puzK/YVvgTEtY7iE2nYR8EaF9CGZVMtky	Maggio	Carroll	Belle_Hahn@yahoo.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
9	Louisa_MacGyver86	$2b$10$jafVF8EhMrclqVTibDtNyeY1dLY3bYX1oU.zApFSCFtWxAyeFjtsK	Marks	Dudley	Rosella_Maggio@gmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
10	Estel.Kohler39	$2b$10$uyyt5qlAwpk0P5umz3zm0OXRj31L2oMDAZkZwwHRdnv5jlwtetYNG	Wiza	Cristobal	Emmet37@hotmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
11	Cory_Kemmer	$2b$10$moo367YxcJB3AlyqfdIXluBBv7JkMf.9JhPNJAbG.I53vBUxmCQye	Rath	Fredy	Urban_Hermann@gmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
12	Gerry.Hills	$2b$10$OGNwradmg4Wxf10OeMrqIOaZXwokJXUFIsu5BEfUV/PVog4VEBdVe	Lowe	Anastasia	Odie.Fay@gmail.com	\N	https://static.vecteezy.com/system/resources/thumbnails/035/857/779/small/people-face-avatar-icon-cartoon-character-png.png	\N	f
43	Lakaka	$2b$10$bn9BOk4cDD50WWedi6SWquLYKfhhvEJ44gj26RzXLeKjkcgL5pnhO	Lakaka	Lakaka	lakaka@gmail.com	06		2026-01-07 00:00:00	f
46	kévin	$2b$10$z5SQV6tFQy4NlDlWeU2iV.ZK8TH.AI791AabwqymqO4ogA36Pq7SO	tqwfqfqfq	qdqdqd	caca@caca.caca	9876543		1398-08-05 00:00:00	f
47	hh	$2b$10$PXYi9S9W0WrD6GPI6/yv1.RL.nck.eU/Gzgqv1U5PIFle/tS1wYEq	hh	hh	hhja@gmail.com	567		2026-01-09 00:00:00	f
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: prisma; Owner: harris
--

COPY prisma._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
0a34b803-e857-4b7b-85bf-02621bfe9f18	13638aba4fa430c7f6f8d2967f11f112090842c8df08638238eb951aee2d526e	2026-01-02 10:41:24.543491+00	20251206123520_init	\N	\N	2026-01-02 10:41:23.5895+00	1
4fe310be-7ea7-4329-8619-b78a02e11337	d7689e45c8e6c0741fd0553b0a103ca045b91bcfe9826e00471fa058d914d487	2026-01-02 10:41:25.427839+00	20251207110754_make_fields_optional	\N	\N	2026-01-02 10:41:24.789694+00	1
1d2c6ded-7252-43ec-b9c3-51d1fac644cc	f3e782ac3be93ddc2dff65430e43b24f6660d42e795c62051558909fa9c11db4	2026-01-02 10:41:26.573845+00	20251208134157_isadmin	\N	\N	2026-01-02 10:41:25.796157+00	1
6a44f13c-34d5-4b9a-b6e4-4458b9370a10	6aa84ce106836fec135ce86d14a76e8efe52aa5fd8a586c065e56aef55c85ca4	2026-01-02 10:41:27.778653+00	20251210125404_etnaair	\N	\N	2026-01-02 10:41:26.974485+00	1
aa051925-578d-467c-9cb0-a79fc4ae4e2f	a8fa2ade9e16bec777e4aef17c20b41d87d7f3128a5e3f4d26e253540e5c5ea6	2026-01-02 10:41:28.655625+00	20251210130728_etnaair	\N	\N	2026-01-02 10:41:27.986187+00	1
ca26a8e0-c549-4a23-b346-4e63ef05d34c	cc14814255cd9d0e27f1576655e8d6cbcccef87b3a5544cfc289861fe2c7ab80	2026-01-02 10:41:29.663576+00	20251219123601_init	\N	\N	2026-01-02 10:41:28.903509+00	1
c32fa31a-0596-4c4f-8966-f7da27617d41	06009f619040d60c851e42e33f0a4a8065ae4e18e64c02422ed8b93bd2bf3b6d	2026-01-02 10:41:30.632065+00	20251223092521_init	\N	\N	2026-01-02 10:41:29.830231+00	1
bf9cd937-a52d-406e-9911-3d234003af37	d5ecd870c1f4552ef5f07c0c4329c705c7feb217cd3d7d6e184a6fb5d94b7991	2026-01-02 10:41:31.550692+00	20251223092541_init	\N	\N	2026-01-02 10:41:30.88796+00	1
4d677808-88b3-4311-a501-718c8f8c2018	073d2f91c75d2bfe16879dee224fe2c53f5d411e76582974a11085a3bd6ef3c2	2026-01-02 10:41:32.473635+00	20251224120534_init	\N	\N	2026-01-02 10:41:31.774236+00	1
e98bf4f0-25ec-432b-9796-b58c199d28fb	3452bae4025ead3bad98ed0c9c3b2c8bf8c9eb16e40715fb56a1f2933adaac10	2026-01-02 10:41:33.332927+00	20251224122707_init	\N	\N	2026-01-02 10:41:32.799351+00	1
578e72df-a5ed-43c5-a19c-e8f3d4e0db53	8d5dee43bd06f2ea7791aefbb8414b2b11b93f41ceaeef7d4c935ec01bf2223a	2026-01-02 10:41:33.597745+00	20251229102100_init	\N	\N	2026-01-02 10:41:33.410547+00	1
6c09ca62-a2fe-4e46-ad6e-0930fc4d53df	a23ef51081086208021ffe7ec7b763b9650ae39196ffdedfee2492dbcffe9c90	2026-01-02 10:41:33.858733+00	20251229104009_init	\N	\N	2026-01-02 10:41:33.688538+00	1
1fedcf73-5a4a-4e90-8ded-ad27e9e3ea66	6719265c265c830d00a71e8bbafe4d1ddcdbf521d192a74919979def090a2bb6	2026-01-02 10:41:34.136761+00	20251230082529_init	\N	\N	2026-01-02 10:41:33.954775+00	1
\.


--
-- Name: Annonces_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Annonces_id_seq"', 112, true);


--
-- Name: Category_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Category_id_seq"', 3, true);


--
-- Name: Company_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Company_id_seq"', 1, false);


--
-- Name: Reservations_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Reservations_id_seq"', 20, true);


--
-- Name: Review_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Review_id_seq"', 1, false);


--
-- Name: Users_id_seq; Type: SEQUENCE SET; Schema: prisma; Owner: harris
--

SELECT pg_catalog.setval('prisma."Users_id_seq"', 47, true);


--
-- Name: Annonces Annonces_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Annonces"
    ADD CONSTRAINT "Annonces_pkey" PRIMARY KEY (id);


--
-- Name: Category Category_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Category"
    ADD CONSTRAINT "Category_pkey" PRIMARY KEY (id);


--
-- Name: Company Company_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Company"
    ADD CONSTRAINT "Company_pkey" PRIMARY KEY (id);


--
-- Name: Reservations Reservations_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Reservations"
    ADD CONSTRAINT "Reservations_pkey" PRIMARY KEY (id);


--
-- Name: Review Review_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Review"
    ADD CONSTRAINT "Review_pkey" PRIMARY KEY (id);


--
-- Name: Users Users_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Users"
    ADD CONSTRAINT "Users_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Category_name_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Category_name_key" ON prisma."Category" USING btree (name);


--
-- Name: Company_CompanyEmail_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Company_CompanyEmail_key" ON prisma."Company" USING btree ("CompanyEmail");


--
-- Name: Company_SiretNumber_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Company_SiretNumber_key" ON prisma."Company" USING btree ("SiretNumber");


--
-- Name: Review_reservationId_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Review_reservationId_key" ON prisma."Review" USING btree ("reservationId");


--
-- Name: Users_email_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Users_email_key" ON prisma."Users" USING btree (email);


--
-- Name: Users_login_key; Type: INDEX; Schema: prisma; Owner: harris
--

CREATE UNIQUE INDEX "Users_login_key" ON prisma."Users" USING btree (login);


--
-- Name: Annonces Annonces_categoryId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Annonces"
    ADD CONSTRAINT "Annonces_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES prisma."Category"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Annonces Annonces_userId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Annonces"
    ADD CONSTRAINT "Annonces_userId_fkey" FOREIGN KEY ("userId") REFERENCES prisma."Users"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Company Company_userId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Company"
    ADD CONSTRAINT "Company_userId_fkey" FOREIGN KEY ("userId") REFERENCES prisma."Users"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Reservations Reservations_UserId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Reservations"
    ADD CONSTRAINT "Reservations_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES prisma."Users"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Reservations Reservations_annoncesId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Reservations"
    ADD CONSTRAINT "Reservations_annoncesId_fkey" FOREIGN KEY ("annoncesId") REFERENCES prisma."Annonces"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Review Review_reservationId_fkey; Type: FK CONSTRAINT; Schema: prisma; Owner: harris
--

ALTER TABLE ONLY prisma."Review"
    ADD CONSTRAINT "Review_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES prisma."Reservations"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict SfM9fApaZKL6EdazjAf0c3wv7q80tbrJdr9OzQsvN7ef42hr3oBDFq1fKE97x5M

