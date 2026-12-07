# Move Zapaero to your new Lovable account

## Best option: transfer the existing project

This keeps the actual Lovable project together instead of creating a separate copy.

1. In the current Lovable account, open **Workspace settings → Access → People** and invite your new account’s email as an **Admin**.
2. Accept the invitation while signed in to the new email.
3. In the current account, open the Zapaero project’s **Project settings → General → Transfer ownership** and transfer it to the new account.
4. In the new account, open the transferred project and check the preview.
5. Set up billing or credits on the new account separately; these do not transfer with the project.

The current project has no connected Lovable Cloud or external database configured. Ownership transfer is the best choice if you want the same project, rather than a fresh copy.

## Alternative: create a separate project from the source ZIP

Use this only if you want a new project rather than transferring ownership.

1. Download **zapaero-source.zip** from Files.
2. In the new Lovable account, open the **+** menu beside the prompt box, choose **Import project to Lovable → Upload code**, and upload the ZIP.
3. After the import, paste the prompt below into that project.

The ZIP contains the app source, configuration, lockfile, and image assets. It intentionally excludes dependencies and internal repository/build files. It does not transfer Lovable account ownership, workspace settings, billing, or a Git connection.

## Copy-ready prompt for the imported project

```text
Continue this imported Zapaero project by Aerogrid Technologies. This is an existing aerospace/deep-tech website, not a request to start over or apply a generic template.

First inspect the imported project and preserve its current pages, design, copy, interactions, responsive behavior, configuration, and supplied image assets. Keep its dark, technical, mission-driven visual direction and restrained accent color. Do not remove working content or replace the design wholesale.

Keep any clearly marked placeholder specifications clearly marked. Do not invent performance numbers, customer names, partners, contact details, certifications, or social accounts. Do not claim there is a database, login system, or connected service unless one is actually configured.

Check the imported app in preview, fix any import or runtime problems with the smallest necessary changes, and preserve existing behavior. Then summarize what works and call out anything that could not be carried over from a source-code archive.
```

## What to expect

- **For the same live project:** use the ownership-transfer steps above.
- **For a new copy:** the ZIP recreates the code and supplied images, but does not transfer the original Lovable project record or account-level settings.
- If the old project is connected to Git outside the current source package, check its Git connection separately in project settings; the ZIP itself does not transfer that connection.
