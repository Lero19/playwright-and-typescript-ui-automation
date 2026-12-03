export class AllureReporter {
  static attachText(name: string, content: string): void {
    // Use Cucumber attachments in hooks for scenario-scoped reporting.
    console.log(JSON.stringify({ attachment: name, content }));
  }
}
