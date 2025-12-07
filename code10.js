gdjs.Untitled_32scene10Code = {};
gdjs.Untitled_32scene10Code.localVariables = [];
gdjs.Untitled_32scene10Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene10Code.GDrkdmgObjects1= [];
gdjs.Untitled_32scene10Code.GDrkdmgObjects2= [];
gdjs.Untitled_32scene10Code.GDtlqnfObjects1= [];
gdjs.Untitled_32scene10Code.GDtlqnfObjects2= [];
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects1= [];
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2= [];
gdjs.Untitled_32scene10Code.GDyghfObjects1= [];
gdjs.Untitled_32scene10Code.GDyghfObjects2= [];
gdjs.Untitled_32scene10Code.GDakanflObjects1= [];
gdjs.Untitled_32scene10Code.GDakanflObjects2= [];


gdjs.Untitled_32scene10Code.asyncCallback12457668 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene10Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("akanfl"), gdjs.Untitled_32scene10Code.GDakanflObjects2);
gdjs.copyArray(runtimeScene.getObjects("tkqnfdf"), gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2);
gdjs.copyArray(runtimeScene.getObjects("tlqnf"), gdjs.Untitled_32scene10Code.GDtlqnfObjects2);
{for(var i = 0, len = gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene10Code.GDtlqnfObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene10Code.GDtlqnfObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32scene10Code.GDakanflObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene10Code.GDakanflObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
gdjs.Untitled_32scene10Code.localVariables.length = 0;
}
gdjs.Untitled_32scene10Code.idToCallbackMap.set(12457668, gdjs.Untitled_32scene10Code.asyncCallback12457668);
gdjs.Untitled_32scene10Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene10Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene10Code.asyncCallback12457668(runtimeScene, asyncObjectsList)), 12457668, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene10Code.asyncCallback12459068 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene10Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene5", false);
}
gdjs.Untitled_32scene10Code.localVariables.length = 0;
}
gdjs.Untitled_32scene10Code.idToCallbackMap.set(12459068, gdjs.Untitled_32scene10Code.asyncCallback12459068);
gdjs.Untitled_32scene10Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene10Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene10Code.asyncCallback12459068(runtimeScene, asyncObjectsList)), 12459068, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene10Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("akanfl"), gdjs.Untitled_32scene10Code.GDakanflObjects1);
gdjs.copyArray(runtimeScene.getObjects("tlqnf"), gdjs.Untitled_32scene10Code.GDtlqnfObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene10Code.GDtlqnfObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene10Code.GDtlqnfObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene10Code.GDakanflObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene10Code.GDakanflObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene10Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene10Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Untitled_32scene10Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene10Code.GDrkdmgObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDrkdmgObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDtlqnfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDtlqnfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDyghfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDyghfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDakanflObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDakanflObjects2.length = 0;

gdjs.Untitled_32scene10Code.eventsList2(runtimeScene);
gdjs.Untitled_32scene10Code.GDrkdmgObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDrkdmgObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDtlqnfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDtlqnfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDtkqnfdfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDyghfObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDyghfObjects2.length = 0;
gdjs.Untitled_32scene10Code.GDakanflObjects1.length = 0;
gdjs.Untitled_32scene10Code.GDakanflObjects2.length = 0;


return;

}

gdjs['Untitled_32scene10Code'] = gdjs.Untitled_32scene10Code;
