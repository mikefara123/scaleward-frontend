"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
  Label,
} from "@components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@lib/utils";
import { useGetOnboardingStatus } from "@onboarding/_hooks";
import { GitBranch, Plus, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useAddCollaborator, useGetSourceCodeConnections } from "../_hooks";

const repositoryUrlSchema = z
  .string()
  .url({ error: "Please enter a valid URL" })
  .refine((url) => url.startsWith("https://github.com/"), {
    error: "URL must be a GitHub repository",
  })
  .refine((url) => /https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(url), {
    error: "URL must follow the format: https://github.com/username/repo",
  });

const formSchema = z.object({
  repositoryUrls: z
    .array(repositoryUrlSchema)
    .min(1, { error: "At least one repository is required" }),
});

type FormValues = z.infer<typeof formSchema>;

export function ManualCollaboratorOption() {
  const { data: sourceCodeConnections } = useGetSourceCodeConnections();
  const { mutate: addCollaborator, isPending } = useAddCollaborator();
  const { data: onboardingStatus } = useGetOnboardingStatus();

  const project_id = onboardingStatus?.result?.project_id;
  const [urlFields, setUrlFields] = useState<string[]>([""]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      repositoryUrls: urlFields,
    },
  });

  const onSubmit = (values: FormValues) => {
    if (project_id) {
      addCollaborator({
        project_id,
        repository_urls: values.repositoryUrls.filter(Boolean),
      });
    }
  };

  const addRepositoryField = () => {
    setUrlFields([...urlFields, ""]);
    form.setValue("repositoryUrls", [...form.getValues().repositoryUrls, ""]);
  };

  const removeRepositoryField = (index: number) => {
    if (urlFields.length > 1) {
      const newFields = urlFields.filter((_, i) => i !== index);
      setUrlFields(newFields);

      const currentUrls = form.getValues().repositoryUrls;
      const newUrls = currentUrls.filter((_, i) => i !== index);
      form.setValue("repositoryUrls", newUrls);
    }
  };

  return (
    <Card data-testid="manual-collaborator-option" className="w-full">
      <CardHeader className="gap-2">
        <CardTitle className="text-xl flex items-center gap-2">
          <GitBranch className="h-5 w-5" />
          Manual: Add Collaborator
        </CardTitle>
        <CardDescription>
          Add dev@scaleward.io as a collaborator to your GitHub repositories.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            data-testid="manual-collaborator-section"
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="space-y-4">
              {urlFields.map((_, index) => (
                <div key={index} className="flex items-start gap-2">
                  <FormField
                    control={form.control}
                    name={`repositoryUrls.${index}`}
                    render={({ field }) => (
                      <FormItem className="flex-1 space-y-2">
                        {index === 0 && (
                          <Label htmlFor={`repositoryUrl-${index}`}>
                            GitHub Repository URLs
                          </Label>
                        )}
                        <FormControl>
                          <Input
                            id={`repositoryUrl-${index}`}
                            placeholder="https://github.com/username/repo"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn("", index === 0 && "mt-8")}
                    onClick={() => removeRepositoryField(index)}
                    disabled={urlFields.length === 1}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={addRepositoryField}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Another Repository
            </Button>

            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Adding Collaborators..." : "Add Collaborators"}
            </Button>
            <div className="text-sm text-gray-500 space-y-2 mt-2">
              <p>Instructions:</p>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Go to your GitHub repository</li>
                <li>
                  Click on &quot;Settings&quot; {`>`} &quot;Collaborators&quot;
                </li>
                <li>Add dev@scaleward.io as a collaborator</li>
                <li>Submit the repository URLs above</li>
              </ol>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
