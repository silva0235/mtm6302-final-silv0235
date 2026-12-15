Client Feedback

Feedback received: The client expressed satisfaction with the final GroceryBuddy application. He was pleased with the overall design, functionality, and user experience, describing the application as easy to navigate while still capturing its main purpose.

Changes made: No additional changes were requested based on the client's feedback. The final application was considered to meet the client's expectations.

Acceptance Testing

Following the client's review, the feedback indicated that GroceryBuddy successfully met the main expectations of the project. The client was satisfied with the design, functionality, and usability of the application, and confirmed that it effectively fulfilled its intended purpose.

Independent acceptance testing was also completed to verify that the application's core features worked as expected.

### GroceryBuddy – Test Cases

| Test | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|------|---------------------|--------|-----------------|---------------|---------|
| 01 | Budget field empty | typed in a valid budget number  | Budget is added | Sucess message is displayed and entered budget is displayed | Pass |
| 02 | Bread selected | Increase quantity | Quantity changes from 1 to 2 | Quantity changed to 2 | Pass |
| 03 | Budget field empty | Enter -50 and save | Error message appears  | Error message appeared  | Pass |
| 04 | Budget set to $50 | Refresh page | Budget remains saved | Budget remained saved | Pass |
| 05 | Product in cart | Remove product | Product disappears and total updates | Product was removed and total updated | Pass |
| 06 | Saved data exists | Click Reset Data | Saved information is cleared | Data and saved information on page was cleared | Pass |
| 07   | List of items in cart                   | page refreshed                 | grocery list saved                             | grocery list remained saved                                               | Pass     |
| 08     | budget was entered                                         | Remove budget                                | Budget removed and reset                                               | Budget was removed                                                                          | Pass         |
| 09       | Total is $0                                                           | items where added to cart                                             | Budget increase accoding to product prices in cart                                                                       | Budget was increaded accordingly                                                                                            | Pass             |
| 10         | No product is selected                                                                      | Yogurt is selected                                                                      | quantity selector pops up for Yogurt                                                                                                                         | Quantity selector pops up for selected product                                                                                                                            | Pass                 |