CREATE TABLE "published_tasks" (
	"task_id" text NOT NULL,
	"person_id" text NOT NULL,
	"person_oid" uuid,
	"nature" text NOT NULL,
	"type" text NOT NULL,
	"type_label" text NOT NULL,
	"type_label_en" text,
	"title" text NOT NULL,
	"state" text DEFAULT 'a_faire' NOT NULL,
	"due_on" date,
	"priority" text NOT NULL,
	"actions" text[] NOT NULL,
	"sensitive" boolean DEFAULT false NOT NULL,
	"site_code" text,
	"link" text NOT NULL,
	"version" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "published_tasks_task_id_person_id_pk" PRIMARY KEY("task_id","person_id"),
	CONSTRAINT "published_tasks_task_check" CHECK (btrim("published_tasks"."task_id") <> '' and length("published_tasks"."task_id") <= 200),
	CONSTRAINT "published_tasks_nature_check" CHECK ("published_tasks"."nature" in ('tache', 'approbation')),
	CONSTRAINT "published_tasks_type_check" CHECK ("published_tasks"."type" ~ '^[a-z][a-z0-9_]{0,59}$'),
	CONSTRAINT "published_tasks_labels_check" CHECK (btrim("published_tasks"."type_label") <> '' and btrim("published_tasks"."title") <> '' and ("published_tasks"."type_label_en" is null or btrim("published_tasks"."type_label_en") <> '')),
	CONSTRAINT "published_tasks_state_check" CHECK ("published_tasks"."state" in ('a_faire', 'en_cours', 'en_attente', 'faite', 'annulee')),
	CONSTRAINT "published_tasks_priority_check" CHECK ("published_tasks"."priority" in ('normale', 'haute')),
	CONSTRAINT "published_tasks_actions_check" CHECK (cardinality("published_tasks"."actions") > 0 and "published_tasks"."actions" <@ array['ouvrir', 'commenter', 'approuver', 'refuser', 'demarrer', 'suspendre', 'reprendre', 'terminer']::text[]),
	CONSTRAINT "published_tasks_site_check" CHECK ("published_tasks"."site_code" is null or btrim("published_tasks"."site_code") <> ''),
	CONSTRAINT "published_tasks_link_check" CHECK ("published_tasks"."link" ~ '^https?://'),
	CONSTRAINT "published_tasks_version_check" CHECK (btrim("published_tasks"."version") <> '')
);
--> statement-breakpoint
ALTER TABLE "published_tasks" ADD CONSTRAINT "published_tasks_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "published_tasks_person_oid_idx" ON "published_tasks" USING btree ("person_oid");